export interface ChatMessage {
  id: string;
  sessionId: string;
  role: MessageRole;
  content: string;
  agent: AgentType;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export type MessageRole = 'user' | 'assistant' | 'system';
export type AgentType = 'planner' | 'assistant' | 'guide' | 'budget';

export interface ChatSession {
  id: string;
  userId: string;
  agent: AgentType;
  tripId?: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}
