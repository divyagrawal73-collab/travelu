# Travelu — AI travel companion

A travel-planning platform built as a TypeScript monorepo (Turborepo + pnpm).

| Path | What it is |
|---|---|
| `apps/mobile` | React Native / Expo mobile app |
| `apps/web` | Web build of the app |
| `apps/bot` | Telegram bot (grammY), deployable with Docker / Railway |
| `apps/scraper` | Playwright-based scraper that collects destination data |
| `packages/ai` | AI assistant and itinerary generation |
| `packages/features` | Planner, budget, booking, discover, guide, maps and assistant modules |
| `packages/services` | Integrations for places, hotels, news and community content |
| `packages/core`, `data`, `i18n`, `ui` | Shared types, data, translations and UI components |

## Run
```bash
pnpm install
pnpm dev
```
