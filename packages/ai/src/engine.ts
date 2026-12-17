import { ModelManager, ModelProgress } from './models/manager';
import { PLANNER_SYSTEM_PROMPT } from './prompts/planner';
import { ASSISTANT_SYSTEM_PROMPT } from './prompts/assistant';
import { GUIDE_SYSTEM_PROMPT } from './prompts/guide';
import { BUDGET_SYSTEM_PROMPT } from './prompts/budget';

export type AgentType = 'planner' | 'assistant' | 'guide' | 'budget';

const AGENT_PROMPTS: Record<AgentType, string> = {
  planner: PLANNER_SYSTEM_PROMPT,
  assistant: ASSISTANT_SYSTEM_PROMPT,
  guide: GUIDE_SYSTEM_PROMPT,
  budget: BUDGET_SYSTEM_PROMPT,
};

export interface GenerateOptions {
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
}

export interface AIEngineStatus {
  loaded: boolean;
  model?: string;
  progress?: number;
  error?: string;
}

export class AIEngine {
  private manager: ModelManager;
  private agentModels: Map<AgentType, string> = new Map();
  private initialized: Set<AgentType> = new Set();

  constructor() {
    this.manager = ModelManager.getInstance();
  }

  setAgentModel(agent: AgentType, modelId: string): void {
    this.agentModels.set(agent, modelId);
  }

  async initialize(
    agent: AgentType,
    onProgress?: (progress: ModelProgress) => void
  ): Promise<void> {
    if (this.initialized.has(agent)) return;

    const modelId = this.agentModels.get(agent) || 'llama-3.1-8b-q4';
    await this.manager.loadForAgent(agent, modelId, onProgress);
    this.initialized.add(agent);
  }

  async generate(
    agent: AgentType,
    userMessage: string,
    context?: {
      chatHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
      tripData?: Record<string, unknown>;
      location?: string;
    },
    options?: GenerateOptions
  ): Promise<string> {
    // Ensure agent is initialized
    if (!this.initialized.has(agent)) {
      await this.initialize(agent);
    }

    const systemPrompt = options?.systemPrompt || AGENT_PROMPTS[agent];

    const messages: Array<{ role: string; content: string }> = [
      { role: 'system', content: systemPrompt },
    ];

    if (context?.tripData) {
      messages.push({
        role: 'system',
        content: `Trip context: ${JSON.stringify(context.tripData)}`,
      });
    }

    if (context?.location) {
      messages.push({
        role: 'system',
        content: `Current location: ${context.location}`,
      });
    }

    if (context?.chatHistory) {
      for (const msg of context.chatHistory.slice(-10)) {
        messages.push({ role: msg.role, content: msg.content });
      }
    }

    messages.push({ role: 'user', content: userMessage });

    try {
      return await this.manager.generateForAgent(agent, messages, {
        temperature: options?.temperature ?? 0.7,
        maxTokens: options?.maxTokens ?? 2048,
      });
    } catch (error: any) {
      console.error(`[AIEngine] Generation failed for ${agent}:`, error);
      
      // Fallback: return a helpful message without LLM
      return this.getFallbackResponse(agent, userMessage);
    }
  }

  async *generateStream(
    agent: AgentType,
    userMessage: string,
    context?: {
      chatHistory?: Array<{ role: 'user' | 'assistant'; content: string }>;
      tripData?: Record<string, unknown>;
      location?: string;
    },
    options?: GenerateOptions
  ): AsyncGenerator<string> {
    if (!this.initialized.has(agent)) {
      await this.initialize(agent);
    }

    const systemPrompt = options?.systemPrompt || AGENT_PROMPTS[agent];

    const messages: Array<{ role: string; content: string }> = [
      { role: 'system', content: systemPrompt },
    ];

    if (context?.chatHistory) {
      for (const msg of context.chatHistory.slice(-10)) {
        messages.push({ role: msg.role, content: msg.content });
      }
    }

    messages.push({ role: 'user', content: userMessage });

    try {
      yield* this.manager.generateStreamForAgent(agent, messages, {
        temperature: options?.temperature ?? 0.7,
        maxTokens: options?.maxTokens ?? 2048,
      });
    } catch (error: any) {
      console.error(`[AIEngine] Stream failed for ${agent}:`, error);
      yield this.getFallbackResponse(agent, userMessage);
    }
  }

  getStatus(): Record<AgentType, AIEngineStatus> {
    const managerStatus = this.manager.getStatus();
    const status: Record<string, AIEngineStatus> = {};

    for (const agent of ['planner', 'assistant', 'guide', 'budget'] as AgentType[]) {
      const agentStatus = managerStatus[agent];
      status[agent] = {
        loaded: this.initialized.has(agent),
        model: agentStatus?.loadedModel,
        progress: agentStatus?.progress,
        error: agentStatus?.status === 'error' ? 'Model load failed' : undefined,
      };
    }

    return status as Record<AgentType, AIEngineStatus>;
  }

  async shutdown(): Promise<void> {
    await this.manager.unloadAll();
    this.initialized.clear();
  }

  private getFallbackResponse(agent: AgentType, userMessage: string): string {
    const fallbacks: Record<AgentType, (msg: string) => string> = {
      planner: (msg) => {
        if (msg.toLowerCase().includes('everest')) {
          return '🏔️ **Everest Base Camp Trek** (14 days)\n\nDay 1: Fly to Lukla (2,860m), trek to Phakding\nDay 2-3: Trek to Namche Bazaar (3,440m)\nDay 4-5: Acclimatize in Namche\nDay 6-7: Trek to Tengboche, Dingboche\nDay 8-10: Trek to Gorak Shep, EBC\nDay 11-14: Return to Lukla\n\n**Permits:** TIMS + Sagarmatha National Park\n**Budget:** Rs 80,000-150,000';
        }
        return '📋 **Trip Planner**\n\nTell me:\n• Destination (e.g., Everest Base Camp)\n• Duration (days)\n• Budget tier (budget/mid/luxury)\n• Fitness level\n\nI\'ll create a personalized itinerary!';
      },
      assistant: (msg) => {
        return '🏔️ I can help with Nepal travel!\n\nTry asking about:\n• Trek recommendations\n• Cultural tips\n• Permit requirements\n• Weather conditions\n• Budget planning\n• Emergency contacts';
      },
      guide: (msg) => {
        return '🍽️ **Local Guide**\n\nPopular recommendations:\n• Dal Bhat - national dish, unlimited refills\n• Momos - dumplings with tomato achar\n• Newari cuisine - authentic local food\n• Thukpa - Tibetan noodle soup\n\nAsk for specific areas or food types!';
      },
      budget: (msg) => {
        return '💰 **Nepal Budget Guide**\n\n• Budget: $30-50/day\n• Mid-range: $50-100/day\n• Luxury: $100+/day\n\nTrekking costs:\n• Teahouse: $10-30/night\n• Meals: $15-25/day\n• Permits: $50-100\n\nTell me your trip details for a custom estimate!';
      },
    };

    return fallbacks[agent](userMessage);
  }
}
