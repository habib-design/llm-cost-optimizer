
export type Model = {
  id: string;
  apiModelId: string;
  name: string;
  provider: string;
  tier: 'flagship' | 'mid-tier' | 'smallest';
  inputPricePerMillion: number;
  outputPricePerMillion: number;
  pricingSource: string;
  pricingCheckedAt: string;
};

export const models: Model[] = [
  // OPENAI
  {
    id: 'gpt-6.3-astra',
    apiModelId: 'gpt-6.3-astra',
    name: 'GPT-6.3 Astra',
    provider: 'OpenAI',
    tier: 'flagship',
    inputPricePerMillion: 8,
    outputPricePerMillion: 40,
    pricingSource: 'https://developers.openai.com/api/docs/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'gpt-6.1-terra',
    apiModelId: 'gpt-6.1-terra',
    name: 'GPT-6.1 Terra',
    provider: 'OpenAI',
    tier: 'mid-tier',
    inputPricePerMillion: 1,
    outputPricePerMillion: 5,
    pricingSource: 'https://developers.openai.com/api/docs/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'gpt-6-luna',
    apiModelId: 'gpt-6-luna',
    name: 'GPT-6 Luna',
    provider: 'OpenAI',
    tier: 'smallest',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    pricingSource: 'https://developers.openai.com/api/docs/pricing',
    pricingCheckedAt: '2026-12-18',
  },

  // ANTHROPIC
  {
    id: 'claude-opus-5-5',
    apiModelId: 'claude-opus-5-5',
    name: 'Claude Opus 5.5',
    provider: 'Anthropic',
    tier: 'flagship',
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    pricingSource: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'claude-sonnet-5-5',
    apiModelId: 'claude-sonnet-5-5',
    name: 'Claude Sonnet 5.5',
    provider: 'Anthropic',
    tier: 'mid-tier',
    inputPricePerMillion: 2,
    outputPricePerMillion: 10,
    pricingSource: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'claude-haiku-5-5',
    apiModelId: 'claude-haiku-5-5',
    name: 'Claude Haiku 5.5',
    provider: 'Anthropic',
    tier: 'smallest',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.5,
    pricingSource: 'https://platform.claude.com/docs/en/about-claude/pricing',
    pricingCheckedAt: '2026-12-18',
  },

  // GOOGLE GEMINI
  {
    id: 'gemini-3-1-pro-preview',
    apiModelId: 'gemini-3.1-pro-preview',
    name: 'Gemini 3.1 Pro Preview',
    provider: 'Google',
    tier: 'flagship',
    inputPricePerMillion: 2,
    outputPricePerMillion: 12,
    pricingSource: 'https://cloud.google.com/model-garden/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'gemini-3-8-flash',
    apiModelId: 'gemini-3.8-flash',
    name: 'Gemini 3.8 Flash',
    provider: 'Google',
    tier: 'mid-tier',
    inputPricePerMillion: 0.75,
    outputPricePerMillion: 3.75,
    pricingSource: 'https://cloud.google.com/model-garden/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'gemini-3-1-flash-lite',
    apiModelId: 'gemini-3.1-flash-lite',
    name: 'Gemini 3.1 Flash-Lite',
    provider: 'Google',
    tier: 'smallest',
    inputPricePerMillion: 0.25,
    outputPricePerMillion: 1.5,
    pricingSource: 'https://cloud.google.com/model-garden/pricing',
    pricingCheckedAt: '2026-12-18',
  },

  // MISTRAL
  {
    id: 'mistral-large-4',
    apiModelId: 'mistral-large',
    name: 'Mistral Large 4',
    provider: 'Mistral',
    tier: 'flagship',
    inputPricePerMillion: 0.7,
    outputPricePerMillion: 2.1,
    pricingSource: 'https://docs.mistral.ai/inference/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'mistral-small-4',
    apiModelId: 'mistral-small-2603',
    name: 'Mistral Small 4',
    provider: 'Mistral',
    tier: 'mid-tier',
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    pricingSource: 'https://docs.mistral.ai/inference/pricing',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'ministral-3-3b',
    apiModelId: 'ministral-3b-2512',
    name: 'Ministral 3 3B',
    provider: 'Mistral',
    tier: 'smallest',
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.1,
    pricingSource: 'https://docs.mistral.ai/inference/pricing',
    pricingCheckedAt: '2026-12-18',
  },

  // DEEPSEEK
  {
    id: 'deepseek-v4-pro',
    apiModelId: 'deepseek-v4-pro',
    name: 'DeepSeek V4 Pro',
    provider: 'DeepSeek',
    tier: 'flagship',
    inputPricePerMillion: 0.66,
    outputPricePerMillion: 1.98,
    pricingSource: 'https://api-docs.deepseek.com/quick_start/pricing/',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'deepseek-flash',
    apiModelId: 'deepseek-flash',
    name: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    tier: 'smallest',
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    pricingSource: 'https://api-docs.deepseek.com/quick_start/pricing/',
    pricingCheckedAt: '2026-12-18',
  },

  // GROQ - HOSTED OPEN-WEIGHT MODELS
  {
    id: 'gpt-oss-120b',
    apiModelId: 'openai/gpt-oss-120b',
    name: 'GPT OSS 120B',
    provider: 'Groq',
    tier: 'flagship',
    inputPricePerMillion: 0.33,
    outputPricePerMillion: 0.71,
    pricingSource: 'https://console.groq.com/docs/models',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'qwen-3-8-27b',
    apiModelId: 'qwen/qwen3.8-27b',
    name: 'Qwen 3.8 27B (preview)',
    provider: 'Groq',
    tier: 'mid-tier',
    inputPricePerMillion: 0.8,
    outputPricePerMillion: 4,
    pricingSource: 'https://console.groq.com/docs/models',
    pricingCheckedAt: '2026-12-18',
  },
  {
    id: 'gpt-oss-20b',
    apiModelId: 'openai/gpt-oss-20b',
    name: 'GPT OSS 20B',
    provider: 'Groq',
    tier: 'smallest',
    inputPricePerMillion: 0.17,
    outputPricePerMillion: 0.36,
    pricingSource: 'https://console.groq.com/docs/models',
    pricingCheckedAt: '2026-12-18',
  },
];
