# Contributing to MandiMitra

Thank you for helping improve MandiMitra for smallholder farmers in Telangana and across India.

## Core Principles

1. **Offline-First & Local-Only:** Core calculations, datasets, icons, and history must work without internet access. Do not add runtime external APIs, cloud databases, analytics SDKs, or remote CDN dependencies.
2. **Zero AI & Deterministic Math:** All moisture deductions, freight calculations, and net comparisons must remain deterministic and verifiable.
3. **Verified Data Only:** Never invent mandi prices, arrival counts, phone numbers, or testimonials. Label reference datasets clearly with source and checked date.

## Development Workflow

```bash
npm install
npm run typecheck
npm run build
```

Open a pull request against `main` with clear test evidence (`typecheck`, `build`, and offline verification).
