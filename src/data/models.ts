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

export const models: Model[] = [];
