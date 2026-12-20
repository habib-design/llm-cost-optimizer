# Build Log

## Day 1 — 2026-12-15
**Hours worked:** 1 hour

**Shipped today:** Reviewed the assignment requirements and started setting up the React and TypeScript project using Vite. Explored StackBlitz as an alternative development environment after encountering local installation issues.

**Learned:** Understood the product's purpose, how LLM API pricing works, and why separating pricing data from calculation logic would be useful.

**Stuck on:** Encountered an npm ETARGET error involving a Babel dependency during project initialization.

**Tomorrow:** Resolve the development environment issues and establish a working project locally.

## Day 2 — 2026-12-16
**Hours worked:** 2.5 hours

**Shipped today:** Established a working local development environment in VS Code, initialized Git, pushed the project to GitHub, and created the initial AI model catalogue using TypeScript.

**Learned:** Learned how TypeScript types define the structure of model pricing records and how Vite creates a production build.

**Stuck on:** Faced PowerShell execution policy restrictions and dependency installation issues. Used npm.cmd to run npm commands successfully.

**Tomorrow:** Expand the model catalogue, check the workload form functionality, and begin implementing the cost calculation engine.

## Day 3 — 2026-12-17
**Hours worked:** 2.5 hours

**Shipped today:** Expanded the model catalogue across six provider families. Verified multiple workload entries, form persistence across reloads, and provider-dependent model selection. Implemented the monthly cost calculation function and configured Vitest. Successfully passed the first automated cost-engine test.

**Learned:** Understood how monthly requests and average token usage translate into monthly API costs. Learned how describe(), it(), and expect() work in Vitest.

**Stuck on:** Vitest initially reported that no test suite was found because the calculation was checked using console statements and a manual conditional. Converted it into a proper automated test using Vitest assertions.

**Tomorrow:** Expand automated test coverage, verify official model pricing, and implement optimization strategies.

## Day 4 — 2026-12-18
**Hours worked:** 3–4 hours

**Shipped today:** Added input-only and output-only tests, checked model pricing, connected the model selector and implemented a savings dashboard. All 18 optimization and pricing tests passed locally. A separate AI-assisted draft adds intake review, schema checks and CI. Live integration is still pending.

**Learned:** A full model switch and partial routing are alternative plans. Adding their savings together would overstate the result.

**Stuck on:** A nested Vitest test was missed. Separating the tests fixed discovery. Vite also detected an existing server on port 5173 when I tried to start another one.

**Tomorrow:** Verify AI intake with a live provider and database limits, then work on saving reports, email and sharing.

## Day 5 — 2026-12-19
**Hours worked:** 5 hours (recorded at the time)

**Shipped today:** I connected Groq to the workload form and set up Supabase to track and limit AI requests. All 24 tests passed locally, lint and build checks passed, and GitHub Actions completed successfully. I deployed Meterline on Vercel. A live test with 40,000 monthly support chats produced an estimated monthly cost of $1,440 before optimization and $17.76 after optimization.

I also called one person to ask for feedback on Meterline.

**Learned:** Vercel needs its own environment variables because Git ignores my local settings. I also learned how to let users review AI-generated values before the cost engine calculates savings.

**Stuck on:** I searched the GitHub Actions template gallery for my workflow. Checking the run for the latest commit confirmed it had already passed. The live test confirmed that one AI request worked. I still need to check what happens at the request limit.

**Tomorrow:** Prioritize email delivery and shareable reports, verify the request limits, and follow up on customer interviews and documentation.

## Day 6 — 2026-12-20
**Hours worked:** 6 hours

**Shipped today:** I pushed the report and email changes to GitHub and configured Brevo on Vercel. The latest CI run passed. With AI assistance, I tested a public report, its 1200 × 630 preview and one email sent to my own inbox. The report showed $1,422.24 in estimated monthly savings without displaying my address. I also worked on the interviews, README, demo and retrospective.

**Learned:** A provider accepting an email is only the first step. Checking the inbox and opening the link confirmed the experience a recipient would have. I also learned to separate a fixed subscription from usage-based API costs when interpreting interview answers.

**Stuck on:** The first Windows run of the new report tests had timed out while generating the preview image. The fix kept both dimension checks and raised only that test’s timeout. The latest automated checks passed. I still need to confirm the mobile Lighthouse scores.

**Tomorrow:** Check the published README and demo links, review the interview evidence, run the mobile audit, verify the final GitHub checks and submit the repository and deployment through the Google Form.
