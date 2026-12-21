# Meterline customer conversations

Each conversation lasted 10–12 minutes. Employers cover work-related AI expenses. The reported amounts may include subscriptions, and I could not verify how much each company pays for metered API usage. I kept the speakers’ original wording in quotation marks.

During the final review, I used these conversations to revise the guidance in the workload form and model comparison. The pricing formulas stayed the same.

## SAF — DevOps Engineer

**Company stage** — Established company  
**Reported monthly AI spend** — ₹3,000. The billing method is unclear.

### Daily debugging

SAF named a tool he uses daily, “Claude”, and described his daily routine as “Daily use kar ke, Error ko correction”. He also said, “Nahi zarurat nahi padi”.

### What surprised me

SAF could describe the value of Claude in a few words. He uses it to fix errors. That answer made me reconsider how easily someone who uses AI every day can answer the first few questions in Meterline. Someone might remember fixing ten bugs yesterday without knowing how many requests those fixes took.

### Product change — explain how to count requests

I added a debugging example beside the monthly request field. If an application sends one error message to an API and makes two follow-up calls, enter three requests for that debugging session. Check the provider’s usage dashboard for average token counts. If the ₹3,000 covers a fixed subscription, changing the number of calls in Meterline cannot predict a reduction in that fee.

## AK — AI Engineer

**Company stage** — Established company  
**Reported monthly AI spend** — At least $100 for a plan. Additional purchases may vary.

### Who pays and what makes a switch worthwhile

AK uses Copilot and described the split between work and personal spending in his own words. “company karti hai. personal use karne ka apna khud bill pay karte hain”. He also described an occasional extra purchase, “kabhi kabhi 2 baar lena padta hai”.

When considering another model, AK would “chk benchmark, output, contxt switching”.

### What surprised me

The second purchase caught my attention. A single monthly plan price can leave out a cost that matters to the person paying the bill. I also expected price to feature more prominently in AK’s criteria for changing models. He focused on what happens to his work during a switch.

### Product change — compare the cost of switching

I added a reminder above the form to exclude fixed fees and a short checklist inside the model comparison. Separate the recurring plan, extra purchases and metered API charges. Compare only the charges a switch could affect. Then run the same coding task on both models, check the result against a relevant benchmark and record any extra work needed to restore context. A lower price is useful only if the workflow still works for the engineer.

## SA — Software Engineer

**Company stage** — Established education technology company  
**Reported AI spend** — $100 per person, paid by the company. The billing period and metered API share need confirmation.

### Coding and data analysis

SA described his integration work as “AI API integrate” and the purpose as “to code & data insights”. Asked about problems with spending, he said “no problem”. His priorities when considering another model were “agents . response time”.

### What surprised me

SA works directly with an API, yet the cost question drew a very short answer. Response time gave me a more useful way to think about his work. A model can cost less per request and still leave an engineer waiting longer for an agent to finish a task.

### Product change — explain which requests can wait

I added examples beside the batch eligibility field. An interactive coding request usually needs an immediate answer. A scheduled analysis that can wait until the next morning may qualify for batching. Count only requests that can tolerate the provider’s delivery window. For an agent, time the whole task across all its calls before deciding whether a cheaper model is a good fit.
