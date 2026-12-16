
import { calculateMonthlyCost } from './costEngine'

const workload = {
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
}

const pricing = {
  inputPricePerMillion: 2,
  outputPricePerMillion: 8,
}

const result = calculateMonthlyCost(workload, pricing)

console.log('Expected: $320')
console.log('Actual: $' + result)

if (result !== 320) {
  throw new Error('Cost calculation failed!')
}

console.log('Test passed!')
