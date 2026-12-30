# Rental Manager — reliability and security update

## What's changed

- Public, read-only `GET /api/health` checks the existing rental API can start, without reading Firestore records or exposing credentials, accounts, versions or property data. This is a liveness check, not proof that Firestore is reachable or production roles work.
- Invalid/expired Firebase login tokens receive 401 rather than misleading 500 responses. Unexpected internal API errors return generic messages; rate limits retain Retry-After. Expected authentication failures are not logged as server outages.
- The mobile/PWA service worker uses cache-first only for successfully downloaded immutable, hashed static assets. API requests never enter the cache, missing JavaScript never receives the offline HTML fallback, and app navigation requests the latest deployment.
- Vitest upgraded to 5.1.2. Production dependencies continue to show zero reported audit findings; full audit falls from eight to five development-tool findings. The remaining Capacitor CLI findings require a separately validated native toolchain upgrade.
- GitHub Actions runs the test suite, production build, and production dependency audit on PRs/main. A scheduled half-hourly health workflow checks the homepage and public backend; the schedule is best effort and may be delayed. No third-party monitoring subscription or database credentials are needed.

## Release prerequisites

Vercel's Node runtime must support Firebase Admin 14's CommonJS/ESM dependency chain. Configure the nonsecret `NODE_OPTIONS=--experimental-require-module` for Preview and Production according to Vercel's advanced Node runtime configuration docs. Keep other environment variables intact.

Run `npm ci --ignore-scripts`, `npm test`, `npm run build`, and `npm audit --omit=dev` with Node 24. The API tests generate synthetic credentials and only exercise routes that reject before accessing records. Do not point test payment mutations at the production Firebase project.

## Still to verify

Real Firestore authentication and owner/tenant/Dad Lite access and payment decisions on an isolated test project, Firebase App Check enforcement, native Android upgrades and device testing. These changes do not alter production Firestore rules or tenant records.
