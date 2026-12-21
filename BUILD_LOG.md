# Build Log

## Day 1 — 2026-12-15

**Hours worked:** 1 hour

**Shipped today:** I read through the assignment and started setting up Meterline with React, TypeScript and Vite. When the local install failed, I tried StackBlitz so I could keep working.

**Learned:** I started to understand how providers charge for input and output tokens. Keeping prices in a separate file would let me update a rate without touching the maths.

**Stuck on:** npm returned an `ETARGET` error. It couldn’t find the version of a Babel package that the project needed.

**Tomorrow:** Get the app running locally in VS Code.

## Day 2 — 2026-12-16

**Hours worked:** 2.5 hours

**Shipped today:** I got the app running on my laptop, set up Git and pushed my first commit to GitHub. I also created `models.ts` and added the first few models and their prices. The production build passed.

**Learned:** Defining a `Model` type gave me a checklist for each entry, including the provider, API model ID and both token prices. I also saw how Vite builds the files that go into the `dist` folder.

**Stuck on:** PowerShell blocked `npm.ps1`. Running `npm.cmd run build` worked without changing my PowerShell settings.

**Tomorrow:** Add more models, check how the form handles multiple workloads and start the monthly cost calculation.

## Day 3 — 2026-12-17

**Hours worked:** 2.5 hours

**Shipped today:** I expanded the catalogue to six providers. I added a second workload, refreshed the page and checked that both entries were still there. I also checked that changing the provider updated the model list. I wrote `calculateMonthlyCost`, set up Vitest and got my first automated test passing.

**Learned:** The calculation clicked when I worked through one example. At 40,000 requests a month, 2,000 input tokens and 500 output tokens per request add up to 80 million input tokens and 20 million output tokens. At the test rates of $2 and $8 per million respectively, that comes to $160 for each side, or $320 in total.

**Stuck on:** My terminal printed “Test passed!” and Vitest still reported zero tests. I’d written that message myself using `console.log`. Once I put the calculation inside `it()` and checked the result with `expect(result).toBe(320)`, Vitest could run it.

**Tomorrow:** Test more cases, check prices against providers’ official pages and start comparing ways to reduce the bill.

## Day 4 — 2026-12-18

**Hours worked:** 3–4 hours

**Shipped today:** I added tests for input-only and output-only usage, checked model prices and connected the model selector to the savings dashboard. All 18 tests passed locally. With AI assistance, I also drafted the intake review screen, validation checks and GitHub Actions workflow. I still needed to test the intake flow with a live provider.

**Learned:** Switching all requests to a cheaper model and routing only some of them are two different plans. Adding both savings figures would count some requests twice.

**Stuck on:** I accidentally put one `it()` block inside another. Moving it outside fixed the test. Later, Vite refused to start because I already had a server running on port 5173.

**Tomorrow:** Connect the intake form to a live provider, check the database limits and start working on saved reports and email sharing.

## Day 5 — 2026-12-19

**Hours worked:** 5 hours (recorded at the time)

**Shipped today:** I connected the workload form to Groq and set up Supabase to track and limit AI requests. All 24 local tests passed, along with lint, the production build and GitHub Actions. I deployed Meterline to Vercel and tried a sample workload of 40,000 support chats a month. The app estimated $1,440 a month before optimization and $17.76 after. I also called one person for feedback on Meterline.

**Learned:** I had to set the environment variables separately on Vercel because my local settings stay out of Git. I also learned where to give users a chance to correct the AI’s guesses, before those numbers reach the calculator.

**Stuck on:** I looked for my workflow in the GitHub Actions template gallery. When I checked the latest commit instead, I saw the workflow had already passed. I confirmed that one live AI request worked, but I still needed to test what happens when someone reaches the limit.

**Tomorrow:** Get report links and email delivery working, test the request limit and follow up on interviews and documentation.

## Day 6 — 2026-12-20

**Hours worked:** 6 hours

**Shipped today:** I pushed the report and email changes to GitHub, configured Brevo on Vercel and checked that CI passed. With AI assistance, I tested a public report, its 1200 × 630 preview image and a report email sent to my own inbox. The public page showed $1,422.24 in estimated monthly savings and kept my email address private. I also worked on the interview notes, README, demo and retrospective.

**Learned:** Brevo accepting the email told me it had received the request. Opening the email in my inbox and following the link showed me what a recipient would actually see. The interviews also made me more careful about treating a monthly subscription as an API bill. Fewer tokens might save money on an API bill while leaving a fixed subscription fee unchanged.

**Stuck on:** On Windows, the preview image took about 6.7 seconds to render. Vitest stopped waiting after five seconds. I increased the timeout for that test alone and kept both image dimension checks. The automated checks passed afterward. I still need to check the mobile Lighthouse scores.

**Tomorrow:** Open the README and demo links on GitHub, review the interview notes, run the mobile audit and check the final CI results. Then submit the repository and live app links through the Google Form.
