import { GUIDE_SYSTEM_PROMPT } from '../prompts/guide';

export class GuideAgent {
  private systemPrompt = GUIDE_SYSTEM_PROMPT;

  async getRecommendation(
    query: string,
    context?: { region?: string; interests?: string[] },
    model: string = 'llama-3.1-8b-q4'
  ): Promise<string> {
    let prompt = this.systemPrompt;
    
    if (context?.region) {
      prompt += `\n\nRegion: ${context.region}`;
    }
    if (context?.interests?.length) {
      prompt += `\n\nInterests: ${context.interests.join(', ')}`;
    }
    
    prompt += `\n\nQuery: ${query}\n\nResponse:`;
    
    return await this.callLLM(prompt, model);
  }

  async getPlaceInfo(placeName: string, model: string = 'llama-3.1-8b-q4'): Promise<string> {
    const prompt = `${this.systemPrompt}\n\nTell me about: ${placeName}\n\nInclude history, cultural significance, practical visiting information, and costs:`;
    
    return await this.callLLM(prompt, model);
  }

  async getPhrasebook(category: string, model: string = 'llama-3.1-8b-q4'): Promise<Record<string, string>> {
    const prompt = `${this.systemPrompt}\n\nProvide useful ${category} phrases in Nepali with English translation:\n\nFormat: {"nepali": "english", ...}`;
    
    const response = await this.callLLM(prompt, model);
    
    try {
      return JSON.parse(response);
    } catch {
      return {};
    }
  }

  private async callLLM(prompt: string, model: string): Promise<string> {
    console.log(`[GuideAgent] Calling LLM with model: ${model}`);
    return '';
  }
}