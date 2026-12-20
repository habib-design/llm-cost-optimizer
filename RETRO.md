# Meterline retrospective

## 1. The bug that took me the longest to understand

My terminal printed “Expected: $320”, “Actual: $320” and “Test passed!” Then Vitest marked the file as failed. That was confusing because I could do the calculation on paper and get the same answer.

I checked the numbers first. At 40,000 requests, 2,000 input tokens and 500 output tokens per request, the test processes 80 million input tokens and 20 million output tokens. At the test rates of $2 and $8 per million, each side costs $160. I was looking in the wrong place.

The useful clue was the line that said Vitest had found zero tests. My file ran a calculation as soon as it was imported. The success message came from my own console statement. I moved the calculation inside an `it()` block and used `expect(result).toBe(320)`.

I made a related mistake when I put the zero-request test inside the first test. Moving the closing brackets made them independent. Now I check the number of tests the runner actually discovered before I trust the result.

## 2. A decision I reversed

I started the project in VS Code on Windows. When npm couldn't find the requested version of a Babel dependency, I tried StackBlitz. I wanted to get a page running and start working on the calculator while I still had time to learn how the pieces fit together.

For a while, the browser preview was useful. I could add a second workload and refresh the page to check whether the values stayed there. But I also ran into a view-only workspace and a preview that couldn't connect to port 5173. I needed to know which files I was actually changing and which version would reach GitHub.

I decided to move the project back to VS Code. That meant dealing with another issue when PowerShell blocked the npm script. Using `npm.cmd` let me run the commands in the same terminal without changing the system policy.

I would still use a browser editor to try an idea quickly. For this project, keeping the source, tests and Git history together made it much easier to follow what changed each day.

## 3. What the intake prompt needs to get right

The example I kept coming back to was a short description like “We use GPT-6 Luna for 40k support chats per month.” A person understands the volume immediately. A calculator needs the integer 40000. The description also leaves out the average size of each message and reply.

I can reproduce the failure at the validation step. In [the intake tests](src/lib/intake.test.ts), changing the request count in an otherwise valid response to the string `"40k"` causes the parser to reject it. This is a controlled test case. I didn't save an early model response that would establish which prompt first produced that mistake.

The [current prompt](PROMPTS.md) asks the model to expand k and M, use catalogue IDs and return null for missing facts. The schema requires a whole number or null for requests. The review screen flags missing values and lets the user correct them before calculating.

I would improve my development process by saving a small set of anonymized inputs, the prompt version and the actual output for each run. That would make it easier to tell whether a new instruction fixed a problem or simply moved it to another field.

## 4. How I used AI and checked its work

I used ChatGPT and Codex throughout the assignment. I asked for explanations of TypeScript types, the cost formula and Vitest. I also used generated code patches for larger parts of the project, including recommendations, the intake endpoint, report sharing and email delivery. AI helped draft the documentation and run checks against the deployed app.

One prediction I caught was that the report patch would pass all 33 tests on my machine. My Windows run showed 32 passing tests. The preview image test took about 6.7 seconds and exceeded the five-second limit. The production build still passed, which made the test output important.

I shared the error and applied a change that gave only that test 20 seconds. Both checks for the 1200 by 630 image stayed in place. The next GitHub Actions run passed.

I also wanted evidence for email delivery. The app said the provider had accepted the message. With my permission, the assistant checked the inbox and opened the report link. Those checks told me more than the success message alone.

## 5. How I rate my work

**Discipline — 8/10.** I kept the project moving across five separate commit dates and wrote down the blockers, although I left several documentation tasks until the final stretch.

**Code quality — 7/10.** Sharing the calculation functions between the browser and report endpoint keeps estimates consistent, but the main React component still handles enough form state and rendering to make changes harder to follow.

**Design sense — 7/10.** The savings breakdown makes a large number easier to question, especially when almost all the benefit comes from changing models, though the form asks a first-time user to understand several unfamiliar terms.

**Problem-solving — 8/10.** I worked through installation problems, test discovery and an image timeout by checking the actual output, and I would like to get faster at isolating those problems independently.

**Product thinking — 7/10.** The interviews made me think more carefully about who pays for an API and who uses a fixed plan, and I still need to test how clearly the calculator explains that difference.
