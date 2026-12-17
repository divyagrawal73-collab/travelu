import { ASSISTANT_SYSTEM_PROMPT } from '../prompts/assistant';
import type { ChatMessage } from '@travelu/core';

export class AssistantAgent {
  private systemPrompt = ASSISTANT_SYSTEM_PROMPT;

  async respond(
    userMessage: string,
    context?: { tripId?: string; location?: string; chatHistory?: ChatMessage[] },
    model: string = 'llama-3.1-8b-q4'
  ): Promise<string> {
    let prompt = this.systemPrompt;
    
    if (context?.tripId) {
      prompt += `\n\nCurrent Trip ID: ${context.tripId}`;
    }
    if (context?.location) {
      prompt += `\n\nCurrent Location: ${context.location}`;
    }
    if (context?.chatHistory?.length) {
      const recentMessages = context.chatHistory.slice(-10);
      prompt += `\n\nRecent conversation:\n${recentMessages.map(m => `${m.role}: ${m.content}`).join('\n')}`;
    }
    
    prompt += `\n\nUser: ${userMessage}\nAssistant:`;
    
    return await this.callLLM(prompt, model);
  }

  async classifyIntent(message: string): Promise<string> {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('plan') || lowerMessage.includes('itinerary')) return 'plan_trip';
    if (lowerMessage.includes('book') || lowerMessage.includes('hotel') || lowerMessage.includes('flight')) return 'booking';
    if (lowerMessage.includes('where') || lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) return 'recommendation';
    if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('budget')) return 'budget';
    if (lowerMessage.includes('translate') || lowerMessage.includes('say in')) return 'translation';
    if (lowerMessage.includes('help') || lowerMessage.includes('emergency') || lowerMessage.includes('sos')) return 'help';
    
    return 'general';
  }

  private async callLLM(prompt: string, model: string): Promise<string> {
    console.log(`[AssistantAgent] Calling LLM with model: ${model}`);
    return '';
  }
}