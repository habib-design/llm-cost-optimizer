# Pricing sources

Standard, uncached text in USD per million tokens, checked 2026-12-18. Each estimate uses average tokens per request, including billed reasoning in output. The current comparison covers up to 100,000 input and 16,384 output tokens per request. These are comparison limits chosen to avoid applying short rates to long prompts. For mixed lengths, split traffic into similar workloads. Tool fees, taxes, regional premiums and other discounts are excluded.

## OpenAI

- gpt-6.3-astra: input $8 / output $40 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18
- gpt-6.1-terra: input $1 / output $5 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18
- gpt-6-luna: input $0.1 / output $0.5 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18

## Anthropic

- claude-opus-5-5: input $4 / output $20 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18
- claude-sonnet-5-5: input $2 / output $10 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18
- claude-haiku-5-5: input $0.1 / output $0.5 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18

## Google

- gemini-3.1-pro-preview: input $2 / output $12 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18
- gemini-3.8-flash: input $0.75 / output $3.75 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18
- gemini-3.1-flash-lite: input $0.25 / output $1.5 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18

## Mistral

- mistral-large: input $0.7 / output $2.1 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18
- mistral-small-2603: input $0.15 / output $0.6 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18
- ministral-3b-2512: input $0.1 / output $0.1 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18

## DeepSeek

- deepseek-v4-pro: input $0.66 / output $1.98 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18
- deepseek-flash: input $0.15 / output $0.6 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18

## Groq

- openai/gpt-oss-120b: input $0.33 / output $0.71 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18
- qwen/qwen3.8-27b: input $0.8 / output $4 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18
- openai/gpt-oss-20b: input $0.17 / output $0.36 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18

## How to interpret the rates

- OpenAI uses Standard short rates through 272,000 input tokens. Claude Haiku 5.5 changes rates above 100,000. [Claude API identifiers](https://platform.claude.com/docs/en/about-claude/models/overview).
- Google uses global text rates. Pro Preview changes rates above 200,000 input tokens. Flash 3.8 introductory prices run through December 31, 2026. Recheck before using in January. [Gemini API identifiers](https://ai.google.dev/gemini-api/docs/pricing).
- Mistral identifiers come from the model cards linked in [MODEL_TIERS.md](MODEL_TIERS.md). The internal IDs stay stable for saved workloads.
- DeepSeek rates above are off-peak cache misses. At peak, Flash costs $0.30 / $1.20 and Pro costs $1.32 / $3.96 per million input / output tokens. [DeepSeek schedule and prices](https://api-docs.deepseek.com/quick_start/pricing/) checked 2026-12-18. Peak windows are 01:00–04:00 and 06:00–10:00 UTC on weekdays except Chinese public holidays. Defaulting to 100% peak avoids assuming a discount. Adjust the percentage to reflect actual traffic. Only two distinct direct models are listed. Legacy Flash aliases resolve to Flash and cannot provide a separate middle tier.
- Groq lists Qwen as preview. Both preview entries should be evaluated for availability before switching. No live provider calls are needed for this estimator.
- This version prices model changes only. Add official cache read/write and batch sources when enabling those calculations.
