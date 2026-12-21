# Automated tests

Install the locked dependencies with `npm ci`. Run `npm test` for the full suite or `npm test -- src/lib/optimize.test.ts` for one file. Windows PowerShell users can use `npm.cmd` instead of `npm`. All current tests run offline with Vitest.

## src/lib/costEngine.test.ts

1. Normal volume produces a $320 monthly bill.
2. Zero requests produce zero cost.
3. Input-only traffic produces $20.
4. Output-only traffic produces $40.
5. Fractional cents survive until display rounding.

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

## tests/report.test.ts

Run this file with `npm test -- tests/report.test.ts`. The database and email responses are mocked.

1. Recalculate savings on the server and exclude arbitrary fields from the snapshot.
2. Reject more than 20 workloads or a negative request count.
3. Check the public HTML for the savings figure, Open Graph image URL and large Twitter card.
4. Check that the PNG is 1,200 pixels wide and 630 pixels high.
5. Reject an invalid email with HTTP 400 before contacting storage.
6. Return HTTP 429 after a refused reservation and skip the email call.
7. Keep company details out of the public payload and include the report link in the email.
8. Return the saved URL even when the email provider declines the request.

## Reports deployment and checks

1. Apply supabase/reports.sql after supabase/intake.sql in the Meterline project. Keep the four intake environment variables.
2. Configure an authorized sender for transactional emails in Brevo. Set BREVO_API_KEY (API key, not SMTP password) and REPORT_FROM (verified email address only) as server variables in Vercel Production. Redeploy after changes. Never prefix these secrets with VITE_.
3. The canonical report origin in api/report.ts is https://llm-cost-optimizer-steel.vercel.app. Update it and the corresponding test if the site moves.
4. Create an estimate, generate a public link, open it in a private window and check the numbers. Append /card.png to the link and verify the savings image. No email is needed to share.
5. Use your own email to request a report. Verify inbox delivery, the private leads row and absence of personal information in the report and its source. A provider acknowledgement alone does not prove delivery. A failed send can still leave a saved lead. Call requests and alert subscriptions record opt-ins for follow-up.
6. Daily UTC limits are 20 links per IP and 500 total, plus 5 email requests per IP, 3 per recipient and 80 total. Each reservation and insert is atomic. The public view fetches one unguessable UUID. Keep the URL private if traffic volumes are sensitive. Rows persist until deleted by the operator.
