# How to use the inspection tooling

This repository includes a small toolchain to inspect the PsyLog API and generate TypeScript types from its OpenAPI spec.

Steps:

1. Install dependencies

   npm install

2. Run the inspector

   npm run inspect

What this does:
- fetches the OpenAPI JSON from https://psylog.dev/api/v1/openapi.json (saved to api-inspection/openapi.json)
- fetches a few example endpoints (substances, categories, structures) to api-inspection/samples/
- runs openapi-typescript to generate TypeScript type definitions to src/lib/schemas/psylog-openapi.d.ts

After this you can:
- use src/lib/api-client.ts to query the API
- implement runtime validation (zod) against the generated types
- build the UI that consumes the API
