# Task quality tiers

Use the lowest estimated bill that clears the chosen quality floor. A tie keeps the current model. A current model below the floor is still priced as the baseline. The tool never claims it meets the floor just because it is cheap.

Each row links to the provider evidence behind the assessment. Scores are my working estimates for text tasks, not published benchmark results. **0** excludes a pairing, **1** allows simple tasks, **2** allows standard work, **3** is the frontier shortlist. The form maps cheapest, good enough and frontier to minimum scores 1, 2 and 3. Catalogue size labels describe the selected lineup and do not rank models across providers.

| Model | Chat | Classification | Summary | Code | RAG | Agents |
|---|---:|---:|---:|---:|---:|---:|
| [GPT-6.3 Astra](https://developers.openai.com/api/docs/models) | 3 | 3 | 3 | 3 | 3 | 3 |
| [GPT-6.1 Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) | 2 | 2 | 2 | 2 | 2 | 2 |
| [GPT-6 Luna](https://developers.openai.com/api/docs/models) | 1 | 2 | 1 | 1 | 1 | 1 |
| [Claude Opus 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | 3 | 3 | 3 | 3 | 3 | 3 |
| [Claude Sonnet 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | 2 | 2 | 2 | 2 | 2 | 2 |
| [Claude Haiku 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) | 1 | 2 | 1 | 1 | 1 | 1 |
| [Gemini 3.1 Pro Preview](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview) | 3 | 3 | 3 | 3 | 3 | 3 |
| [Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/models) | 2 | 2 | 2 | 2 | 2 | 2 |
| [Gemini 3.1 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite) | 1 | 2 | 1 | 1 | 1 | 1 |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | 2 | 2 | 2 | 2 | 2 | 2 |
| [Mistral Small 4](https://docs.mistral.ai/models/mistral-small-4-0-26-03) | 2 | 2 | 2 | 2 | 1 | 1 |
| [Ministral 3 3B](https://docs.mistral.ai/models/ministral-3-3b-25-12) | 1 | 1 | 1 | 0 | 0 | 0 |
| [DeepSeek V4 Pro](https://api-docs.deepseek.com/quick_start/pricing/) | 2 | 2 | 2 | 2 | 2 | 2 |
| [DeepSeek V4.1 Flash](https://api-docs.deepseek.com/quick_start/pricing/) | 2 | 2 | 2 | 1 | 1 | 2 |
| [GPT OSS 120B](https://openai.com/index/introducing-gpt-oss/) | 2 | 2 | 2 | 2 | 2 | 2 |
| [Qwen 3.8 27B (preview)](https://console.groq.com/docs/model/qwen/qwen3.8-27b) | 2 | 2 | 2 | 2 | 2 | 2 |
| [GPT OSS 20B](https://openai.com/index/introducing-gpt-oss/) | 1 | 2 | 1 | 1 | 1 | 1 |

## Judgement calls

- Astra, Opus and Pro Preview are the high-reasoning options in this set. Their complex coding and tool-use positioning is the basis for keeping them on the frontier shortlist. Extending that to text and retrieval tasks is an assumption.
- Terra and Sonnet balance cost with general work. Luna, Haiku and Flash-Lite focus on high-volume tasks, so the standard floor admits them for bounded label extraction. Longer answers require more validation. Gemini Flash also targets engineering and agents.
- Mistral Large combines reasoning and tool use. Small has coding support but is treated more cautiously for retrieval and multi-step tasks. The 3B model is a candidate for simple text work only.
- DeepSeek documents structured output and tool support for both models and specifically describes agent improvements for Flash. Pro gets the broader standard rating. The API feature list alone gives limited evidence for relative quality.
- The GPT OSS release documents reasoning and tool evaluations. Prefer the larger model for open-ended work. Qwen has reasoning and coding support but preview availability adds risk.

These are screening criteria. Before migration, replay representative requests and compare extraction accuracy, factual mistakes, code test results and tool failures. The same token volumes are assumed across models. Different tokenizers or reasoning lengths can change the ranking.
