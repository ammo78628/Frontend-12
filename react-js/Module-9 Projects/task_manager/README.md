# Task Manager

A React task manager with a small JSON Server API for local development.

## Run locally

1. Install the locked packages with `npm ci`.
2. Copy the example database: `Copy-Item db.example.json db.json`.
3. In one terminal, start the API with `npm run json-server`.
4. In another terminal, start the app with `npm run dev`.

The demo admin login is `admin@taskmanager.com` / `Admin@123`.

The local `db.json` file is intentionally ignored by Git so employee contact and salary data are not uploaded. Start from the empty `db.example.json` and add your own local records.

## Checks

- `npm run build`
- `npm run lint`
