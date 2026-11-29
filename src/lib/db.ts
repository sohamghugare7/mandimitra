"use client";

export type SavedCalculation = {
  id: string;
  createdAt: string;
  cropId: string;
  cropName: string;
  scenarioId: string;
  bags: number;
  moisture: number;
  vehicleId: string;
  winnerId: string;
  winnerName: string;
  winnerNet: number;
  protectedRupees: number;
};

export type AppSettings = {
  theme: "light" | "dark";
  lang: "en" | "te" | "hi";
};

export type ExportBackup = {
  app: "MandiMitra";
  schemaVersion: 1;
  exportedAt: string;
  settings: AppSettings;
  calculations: SavedCalculation[];
};

const DB_NAME = "mandimitra-db";
const DB_VERSION = 1;
const STORE_CALCS = "calculations";
const STORE_SETTINGS = "settings";

function isIndexedDbAvailable(): boolean {
  return typeof window !== "undefined" && "indexedDB" in window;
}

export function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error("IndexedDB is not available in this browser."));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_CALCS)) {
        const calcStore = db.createObjectStore(STORE_CALCS, { keyPath: "id" });
        calcStore.createIndex("createdAt", "createdAt", { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Failed to open local database."));
  });
}

export async function saveCalculation(
  entry: Omit<SavedCalculation, "id" | "createdAt">,
): Promise<SavedCalculation> {
  const record: SavedCalculation = {
    ...entry,
    id: `calc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CALCS, "readwrite");
    tx.objectStore(STORE_CALCS).put(record);
    tx.oncomplete = () => {
      db.close();
      resolve(record);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to save calculation."));
    };
  });
}

export async function listCalculations(): Promise<SavedCalculation[]> {
  if (!isIndexedDbAvailable()) return [];
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CALCS, "readonly");
    const req = tx.objectStore(STORE_CALCS).getAll();
    req.onsuccess = () => {
      const rows = (req.result as SavedCalculation[]) ?? [];
      rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      db.close();
      resolve(rows);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error("Failed to load local history."));
    };
  });
}

export async function deleteCalculation(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_CALCS, "readwrite");
    tx.objectStore(STORE_CALCS).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to delete calculation."));
    };
  });
}

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  if (!isIndexedDbAvailable()) return fallback;
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_SETTINGS, "readonly");
      const req = tx.objectStore(STORE_SETTINGS).get(key);
      req.onsuccess = () => {
        const res = req.result as { key: string; value: T } | undefined;
        db.close();
        resolve(res ? res.value : fallback);
      };
      req.onerror = () => {
        db.close();
        resolve(fallback);
      };
    });
  } catch {
    return fallback;
  }
}

export async function setSetting<T>(key: string, value: T): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_SETTINGS, "readwrite");
    tx.objectStore(STORE_SETTINGS).put({ key, value });
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to save setting."));
    };
  });
}

export async function exportLocalData(): Promise<ExportBackup> {
  const [calculations, theme, lang] = await Promise.all([
    listCalculations(),
    getSetting<"light" | "dark">("theme", "light"),
    getSetting<"en" | "te" | "hi">("lang", "en"),
  ]);
  return {
    app: "MandiMitra",
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    settings: { theme, lang },
    calculations,
  };
}

function isValidCalculation(row: unknown): row is SavedCalculation {
  if (typeof row !== "object" || row === null || Array.isArray(row)) return false;
  const r = row as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    typeof r.createdAt === "string" &&
    typeof r.cropId === "string" &&
    typeof r.cropName === "string" &&
    typeof r.scenarioId === "string" &&
    typeof r.bags === "number" &&
    Number.isFinite(r.bags) &&
    typeof r.moisture === "number" &&
    Number.isFinite(r.moisture) &&
    typeof r.vehicleId === "string" &&
    typeof r.winnerId === "string" &&
    typeof r.winnerName === "string" &&
    typeof r.winnerNet === "number" &&
    Number.isFinite(r.winnerNet) &&
    typeof r.protectedRupees === "number" &&
    Number.isFinite(r.protectedRupees)
  );
}

export async function importLocalData(rawJson: string): Promise<{ importedCount: number }> {
  if (rawJson.length > 2_000_000) {
    throw new Error("Backup file is too large (max 2 MB).");
  }
  const parsed = JSON.parse(rawJson) as Record<string, unknown>;
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    parsed.app !== "MandiMitra" ||
    parsed.schemaVersion !== 1 ||
    !Array.isArray(parsed.calculations)
  ) {
    throw new Error("Invalid MandiMitra backup format.");
  }

  const validRows = parsed.calculations.filter(isValidCalculation);
  if (validRows.length !== parsed.calculations.length) {
    throw new Error("Backup contains malformed calculation entries.");
  }

  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction([STORE_CALCS, STORE_SETTINGS], "readwrite");
    const calcStore = tx.objectStore(STORE_CALCS);
    for (const row of validRows) {
      calcStore.put(row);
    }
    if (typeof parsed.settings === "object" && parsed.settings !== null) {
      const s = parsed.settings as Record<string, unknown>;
      if (s.theme === "light" || s.theme === "dark") {
        tx.objectStore(STORE_SETTINGS).put({ key: "theme", value: s.theme });
      }
      if (s.lang === "en" || s.lang === "te" || s.lang === "hi") {
        tx.objectStore(STORE_SETTINGS).put({ key: "lang", value: s.lang });
      }
    }
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to import backup."));
    };
  });

  return { importedCount: validRows.length };
}

export async function resetAllLocalData(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_CALCS, STORE_SETTINGS], "readwrite");
    tx.objectStore(STORE_CALCS).clear();
    tx.objectStore(STORE_SETTINGS).clear();
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to reset local storage."));
    };
  });
}
