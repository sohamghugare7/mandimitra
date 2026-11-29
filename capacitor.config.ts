import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mandimitra.app",
  appName: "MandiMitra",
  webDir: "out",
  android: {
    allowMixedContent: false,
    backgroundColor: "#FAF8F4",
  },
  ios: {
    contentInset: "automatic",
    backgroundColor: "#FAF8F4",
  },
};

export default config;
