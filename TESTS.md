# Automated tests

Install the locked dependencies with `npm ci`. Run `npm test` for the full suite or `npm test -- src/lib/optimize.test.ts` for one file. Windows PowerShell users can use `npm.cmd` instead of `npm`. All current tests run offline with Vitest.

## src/lib/costEngine.test.ts

1. Normal volume produces a $320 monthly bill.
2. Zero requests produce zero cost.
3. Input-only traffic produces $20.
4. Output-only traffic produces $40.

## src/lib/recommend.test.ts

1. Rank the three cheapest eligible models by combined input and output cost.
2. Accept focused classification models and protect the frontier floor.
3. Avoid equal or higher cost replacements.
4. Blend DeepSeek peak and off-peak rates and avoid switching on ties.
5. Reject provider mismatches, negative requests and unsupported lengths.
6. Keep catalogue IDs unique and covered by the quality matrix.

## src/lib/optimize.test.ts

1. Prove a full switch excludes routing, the old cache and a second discount on batch traffic.
2. Price five delayed requests, one cache write and four reads independently.
3. Suppress caching on short prefixes, cold starts and zero hit rates.
4. Check the 30% routing alternative and frontier protection.
5. Avoid unsupported DeepSeek batch discounts.
6. Reject invalid percentages.
7. Reconcile each bill across 17 models, three batch shares and three request volumes.
8. Preserve online traffic when cache reuse beats batch pricing.

## src/lib/intake.test.ts

1. Preserve multiple lines and mark defaults.
2. Require manual selection when a model or volume is missing.
3. Reject incorrect types, unsupported fields, invented prices and invalid ranges.
4. Reject empty, incomplete and oversized replies.

## tests/intake-api.test.ts

1. Ensure a refused reservation prevents the provider call.
2. Fail safely on invalid provider data.

The endpoint tests use simulated responses. Live database and provider checks are separate.
