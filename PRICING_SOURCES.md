# Pricing sources

Standard, uncached text in USD per million tokens, checked 2026-12-18. Each estimate uses average tokens per request, including billed reasoning in output. The current comparison covers up to 100,000 input and 16,384 output tokens per request. These are comparison limits chosen to avoid applying short rates to long prompts. For mixed lengths, split traffic into similar workloads. Tool fees, taxes, regional premiums and other discounts are excluded.
For automatic caching, the write figure below is the ordinary cost of an input cache miss. It is not an extra fee. The comparison table lists batch prices, thresholds and models without a cache discount.


## OpenAI

- gpt-6.3-astra: input $8 / output $40 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18
- Prompt caching: write $10 / read $0.40 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18 (GPT-6.3 Astra)
- gpt-6.1-terra: input $1 / output $5 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18
- Prompt caching: write $1.25 / read $0.05 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18 (GPT-6.1 Terra)
- gpt-6-luna: input $0.1 / output $0.5 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18
- Prompt caching: write $0.125 / read $0.01 per 1M tokens — <https://developers.openai.com/api/docs/pricing> — checked 2026-12-18 (GPT-6 Luna)

## Anthropic

- claude-opus-5-5: input $4 / output $20 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18
- Prompt caching: write $5 / read $0.20 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18 (Claude Opus 5.5)
- claude-sonnet-5-5: input $2 / output $10 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18
- Prompt caching: write $2.50 / read $0.10 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18 (Claude Sonnet 5.5)
- claude-haiku-5-5: input $0.1 / output $0.5 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18
- Prompt caching: write $0.125 / read $0.01 per 1M tokens — <https://platform.claude.com/docs/en/about-claude/pricing> — checked 2026-12-18 (Claude Haiku 5.5)

## Google

- gemini-3.1-pro-preview: input $2 / output $12 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18
- Prompt caching: write $2 / read $0.20 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18 (Gemini 3.1 Pro Preview)
- gemini-3.8-flash: input $0.75 / output $3.75 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18
- Prompt caching: write $0.75 / read $0.075 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18 (Gemini 3.8 Flash)
- gemini-3.1-flash-lite: input $0.25 / output $1.5 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18
- Prompt caching: write $0.25 / read $0.025 per 1M tokens — <https://cloud.google.com/model-garden/pricing> — checked 2026-12-18 (Gemini 3.1 Flash-Lite)

## Mistral

- mistral-large: input $0.7 / output $2.1 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18
- Prompt caching: write $0.70 / read $0.07 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18 (Mistral Large 4)
- mistral-small-2603: input $0.15 / output $0.6 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18
- ministral-3b-2512: input $0.1 / output $0.1 per 1M tokens — <https://docs.mistral.ai/inference/pricing> — checked 2026-12-18

## DeepSeek

- deepseek-v4-pro: input $0.66 / output $1.98 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18
- Prompt caching: write $0.66 / read $0.022 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18 (DeepSeek Pro, off-peak)
- Prompt caching: write $1.32 / read $0.044 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18 (DeepSeek Pro, peak)
- deepseek-flash: input $0.15 / output $0.6 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18
- Prompt caching: write $0.15 / read $0.003 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18 (DeepSeek Flash, off-peak)
- Prompt caching: write $0.30 / read $0.006 per 1M tokens — <https://api-docs.deepseek.com/quick_start/pricing/> — checked 2026-12-18 (DeepSeek Flash, peak)

## Groq

- openai/gpt-oss-120b: input $0.33 / output $0.71 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18
- Prompt caching: write $0.33 / read $0.165 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18 (Groq GPT OSS 120B)
- qwen/qwen3.8-27b: input $0.8 / output $4 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18
- openai/gpt-oss-20b: input $0.17 / output $0.36 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18
- Prompt caching: write $0.17 / read $0.085 per 1M tokens — <https://console.groq.com/docs/models> — checked 2026-12-18 (Groq GPT OSS 20B)

## How to interpret the rates

- OpenAI uses Standard short rates through 272,000 input tokens. Claude Haiku 5.5 changes rates above 100,000. [Claude API identifiers](https://platform.claude.com/docs/en/about-claude/models/overview).
- Google uses global text rates. Pro Preview changes rates above 200,000 input tokens. Flash 3.8 introductory prices run through December 31, 2026. Recheck before using in January. [Gemini API identifiers](https://ai.google.dev/gemini-api/docs/pricing).
- Mistral identifiers come from the model cards linked in [MODEL_TIERS.md](MODEL_TIERS.md). The internal IDs stay stable for saved workloads.
- DeepSeek rates above are off-peak cache misses. At peak, Flash costs $0.30 / $1.20 and Pro costs $1.32 / $3.96 per million input / output tokens. [DeepSeek schedule and prices](https://api-docs.deepseek.com/quick_start/pricing/) checked 2026-12-18. Peak windows are 01:00–04:00 and 06:00–10:00 UTC on weekdays except Chinese public holidays. Defaulting to 100% peak avoids assuming a discount. Adjust the percentage to reflect actual traffic. Only two distinct direct models are listed. Legacy Flash aliases resolve to Flash and cannot provide a separate middle tier.
- Groq lists Qwen as preview. Both preview entries should be evaluated for availability before switching. No live provider calls are needed for this estimator.

## Batch and cache prices

Checked 2026-12-18. USD per million text tokens. A batch pair is input / output. A cache pair is write or miss / read. When the provider automatically caches requests and lists no write surcharge, the miss uses ordinary input pricing. A dash means no discount is applied in this estimator.

| Model | Batch | Cache | Prefix threshold used | Official source |
|---|---:|---:|---:|---|
| GPT-6.3 Astra | $4 / $20 | $10 / $0.40 | 1,024 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-6.1 Terra | $0.50 / $2.50 | $1.25 / $0.05 | 1,024 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| GPT-6 Luna | $0.05 / $0.25 | $0.125 / $0.01 | 1,024 | [OpenAI](https://developers.openai.com/api/docs/pricing) |
| Claude Opus 5.5 | $2 / $10 | $5 / $0.20 | 512 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Sonnet 5.5 | $1 / $5 | $2.50 / $0.10 | 512 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Claude Haiku 5.5 | $0.05 / $0.25 | $0.125 / $0.01 | 512 | [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) |
| Gemini 3.1 Pro Preview | $1 / $6 | $2 / $0.20 | 6,144 | [Google Cloud](https://cloud.google.com/model-garden/pricing) |
| Gemini 3.8 Flash | $0.375 / $1.875 | $0.75 / $0.075 | 6,144 | [Google Cloud](https://cloud.google.com/model-garden/pricing) |
| Gemini 3.1 Flash-Lite | $0.125 / $0.75 | $0.25 / $0.025 | 4,096 | [Google Cloud](https://cloud.google.com/model-garden/pricing) |
| Mistral Large 4 | $0.35 / $1.05 | $0.70 / $0.07 | 1,024* | [Mistral](https://docs.mistral.ai/inference/pricing) |
| Mistral Small 4 | $0.075 / $0.30 | — | — | [Mistral](https://docs.mistral.ai/inference/pricing) |
| Ministral 3B | $0.05 / $0.05 | — | — | [Mistral](https://docs.mistral.ai/inference/pricing) |
| DeepSeek Flash, off-peak | — | $0.15 / $0.003 | 1,024* | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek Flash, peak | — | $0.30 / $0.006 | 1,024* | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek Pro, off-peak | — | $0.66 / $0.022 | 1,024* | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| DeepSeek Pro, peak | — | $1.32 / $0.044 | 1,024* | [DeepSeek](https://api-docs.deepseek.com/quick_start/pricing/) |
| Groq GPT OSS 120B | $0.165 / $0.355 | $0.33 / $0.165 | 1,024* | [Groq](https://console.groq.com/docs/models) |
| Groq GPT OSS 20B | $0.085 / $0.18 | $0.17 / $0.085 | 1,024* | [Groq](https://console.groq.com/docs/models) |
| Groq Qwen 3.8 27B | — | — | — | [Groq](https://console.groq.com/docs/models) |

[OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) uses default 30-minute writes. [Claude](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) uses 5-minute writes. [Google Cloud](https://cloud.google.com/vertex-ai/generative-ai/docs/context-cache/context-cache-overview) uses implicit caching. Flash 3.8 prices are promotional through December 31, 2026.

Starred thresholds are conservative assumptions. [Groq](https://console.groq.com/docs/prompt-caching) gives a range of 128–1,024 and a 50% hit discount. We also use 1,024 for [Mistral](https://docs.mistral.ai/inference/conversations/advanced/prompt-caching) and [DeepSeek](https://api-docs.deepseek.com/guides/kv_cache) without assuming either guarantees hits. [Groq batch](https://console.groq.com/docs/batch) and [Mistral batch](https://docs.mistral.ai/inference/batch-processing) rates use half of standard prices for the included models. Only traffic that can wait up to 24 hours qualifies. Processing time and availability are estimates.

## Avoiding overlapping savings

1. Compare the original plan, quality-qualified replacements and a separate pilot routing 30% of requests to an eligible small model. This assumed split limits exposure while the team validates easy requests. The pilot keeps the remainder on the original model. Each plan uses its own prices for every subsequent step. Prefer staying on ties.
2. Move whole eligible requests to batch at half price or keep all online if caching is cheaper. The same traffic never takes both discounts.
3. For online requests only, treat the first prefix as a miss. The assumed 80% hit rate on subsequent requests is editable. Charge writes for misses and reads for hits on repeated input only. Skip caching when it fails to beat the commitment alternative.
4. Apply the brief’s hypothetical 20% Meterline discount to remaining list-price tokens. Exclude batch traffic and cache-priced prefixes. The difference from the original bill equals the sum of the five displayed savings amounts. Annual estimates hold traffic and prices constant for twelve months.
