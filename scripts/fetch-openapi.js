#!/usr/bin/env node

/**
 * scripts/fetch-openapi.js
 *
 * Downloads the PsyLog OpenAPI JSON and a few example endpoints into api-inspection/.
 * Run: node scripts/fetch-openapi.js
 */

const fs = require('fs');
const path = require('path');

const BASE = process.env.PSYLOG_BASE || 'https://psylog.dev/api/v1';
const OUT_DIR = path.join(__dirname, '..', 'api-inspection');
const SAMPLES_DIR = path.join(OUT_DIR, 'samples');

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'Accept': 'application/json' } });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);
  return await res.json();
}

(async () => {
  try {
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.mkdirSync(SAMPLES_DIR, { recursive: true });

    console.log(`Fetching OpenAPI spec from ${BASE}/openapi.json`);
    try {
      const openapi = await fetchJson(`${BASE}/openapi.json`);
      fs.writeFileSync(path.join(OUT_DIR, 'openapi.json'), JSON.stringify(openapi, null, 2));
      console.log('Saved api-inspection/openapi.json');
    } catch (err) {
      console.warn('Could not fetch openapi.json:', err.message);
      // attempt /openapi or /docs/swagger.json as fallback
      try {
        const fallback = await fetchJson(`${BASE}/openapi`);
        fs.writeFileSync(path.join(OUT_DIR, 'openapi.json'), JSON.stringify(fallback, null, 2));
        console.log('Saved api-inspection/openapi.json (fallback)');
      } catch (err2) {
        console.warn('Fallback openapi endpoints failed too:', err2.message);
      }
    }

    const sampleEndpoints = [
      '/substances/',
      '/categories/',
      '/structures/'
    ];

    for (const ep of sampleEndpoints) {
      const url = `${BASE}${ep}`;
      try {
        console.log(`Fetching sample endpoint ${url}`);
        const json = await fetchJson(url);
        const filename = ep.replace(/\//g, '').toLowerCase() || 'root';
        fs.writeFileSync(path.join(SAMPLES_DIR, `${filename}.json`), JSON.stringify(json, null, 2));
        console.log(`Saved ${path.join('api-inspection', 'samples', `${filename}.json`)}`);
      } catch (err) {
        console.warn(`Failed to fetch ${url}:`, err.message);
      }
    }

    // write a short metadata file
    const meta = { fetched_at: new Date().toISOString(), base_url: BASE };
    fs.writeFileSync(path.join(OUT_DIR, 'metadata.json'), JSON.stringify(meta, null, 2));
    console.log('Wrote metadata.json');

    console.log('\nDone. Run `npm run gen-types` to generate TypeScript types from api-inspection/openapi.json (requires openapi-typescript installed).');
  } catch (err) {
    console.error('Error during fetch:', err);
    process.exit(1);
  }
})();
