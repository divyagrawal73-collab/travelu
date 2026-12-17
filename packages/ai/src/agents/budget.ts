import { BUDGET_SYSTEM_PROMPT } from '../prompts/budget';

export class BudgetAgent {
  private systemPrompt = BUDGET_SYSTEM_PROMPT;

  async getEstimate(
    tripDetails: { duration: number; budgetTier: string; interests: string[] },
    model: string = 'llama-3.1-8b-q4'
  ): Promise<Record<string, unknown>> {
    const prompt = `${this.systemPrompt}\n\nTrip Details: ${JSON.stringify(tripDetails)}\n\nProvide budget estimate in JSON format:`;
    
    const response = await this.callLLM(prompt, model);
    
    try {
      return JSON.parse(response);
    } catch {
      return {};
    }
  }

  async analyzeSpending(
    expenses: Array<{ category: string; amount: number; description: string }>,
    model: string = 'llama-3.1-8b-q4'
  ): Promise<string> {
    const prompt = `${this.systemPrompt}\n\nExpenses: ${JSON.stringify(expenses)}\n\nAnalyze spending and provide insights:`;
    
    return await this.callLLM(prompt, model);
  }

  async optimizeBudget(
    currentBudget: number,
    remaining: number,
    daysLeft: number,
    model: string = 'llama-3.1-8b-q4'
  ): Promise<string> {
    const prompt = `${this.systemPrompt}\n\nBudget: ${currentBudget} NPR\nSpent: ${currentBudget - remaining} NPR\nRemaining: ${remaining} NPR\nDays Left: ${daysLeft}\n\nProvide budget optimization advice:`;
    
    return await this.callLLM(prompt, model);
  }

  private async callLLM(prompt: string, model: string): Promise<string> {
    console.log(`[BudgetAgent] Calling LLM with model: ${model}`);
    return '{}';
  }
}