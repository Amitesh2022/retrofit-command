# RetrofitCommand

RetrofitCommand is a building-transition portfolio for asset owners responding to Europe’s energy-performance requirements. It connects asset evidence, renovation scenarios, investment sequencing and delivery status.

[Watch the verified product demo](docs/demo.webm)

## Business problem and users

Property teams need to turn fragmented EPC evidence into a funded, accountable renovation programme. Asset managers, energy specialists, finance teams and programme leads use one view to prioritise underperforming buildings and advance delivery.

## Key workflows

- Review portfolio investment, project count and energy-reduction targets.
- Advance projects through assessment, planning, delivery and verification.
- Create a validated renovation project with measure, lead, budget and target.
- Search the building register by asset or type.
- Add new assets and identify evidence requiring review.

## Angular technical highlights

- Angular standalone components and routed, title-aware product areas.
- Signals and computed portfolio metrics in an injected domain service.
- Strictly typed reactive forms with synchronous validation.
- OnPush change detection, modern template control flow and SSR configuration.
- Vitest/TestBed shell verification.

## Architecture and state flow

`RetrofitStore` centralises signal-backed assets, projects and transition commands. Routed standalone views inject the store, keep local query/form state close to the UI and render computed portfolio metrics without manual subscriptions.

## Accessibility and responsive behaviour

Inputs have explicit labels, validation appears next to the relevant control, buttons expose meaningful states, and native navigation remains keyboard accessible. Tables and panels reduce gracefully on small screens.

## Run and verify

```bash
npm ci
npm test -- --watch=false
npm run build
npm start
```

## Structure

- `src/app/clinic.store.ts` — signal-backed portfolio domain service
- `src/app/overview.ts` — performance and delivery overview
- `src/app/appointments.ts` — typed project creation workflow
- `src/app/patients.ts` — searchable asset register
- `src/app/app.routes.ts` — route and title configuration

## Tradeoffs and roadmap

Current evidence and financials are illustrative. Production work includes GIS and meter ingestion, EPC document validation, scenario modelling, funding eligibility, carbon accounting, approval gates, contractor integration and immutable audit trails.
