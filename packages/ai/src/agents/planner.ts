import { z } from 'zod';
import { PLANNER_SYSTEM_PROMPT } from '../prompts/planner';
import type { Trip, Day, Activity } from '@travelu/core';

const ItinerarySchema = z.object({
  trip: z.object({
    name: z.string(),
    duration: z.number(),
    budget: z.object({ total: z.number(), perDay: z.number() }),
    days: z.array(z.object({
      date: z.string(),
      location: z.string(),
      altitude: z.number(),
      activities: z.array(z.object({
        time: z.string(),
        activity: z.string(),
        duration: z.string(),
        cost: z.number().optional(),
      })),
      accommodation: z.string(),
      meals: z.string(),
      permits: z.array(z.string()),
      notes: z.string().optional(),
    })),
    permits: z.array(z.string()),
    packingList: z.array(z.string()),
    safetyTips: z.array(z.string()),
  }),
});

export type ItineraryResponse = z.infer<typeof ItinerarySchema>;

export class PlannerAgent {
  private systemPrompt = PLANNER_SYSTEM_PROMPT;

  async generateItinerary(
    userRequest: string,
    model: string = 'llama-3.1-8b-q4'
  ): Promise<ItineraryResponse> {
    const prompt = `${this.systemPrompt}\n\nUser Request: ${userRequest}\n\nGenerate a detailed itinerary in JSON format:`;
    
    const response = await this.callLLM(prompt, model);
    
    try {
      const parsed = JSON.parse(response);
      return ItinerarySchema.parse(parsed);
    } catch (error) {
      throw new Error(`Failed to parse itinerary: ${error}`);
    }
  }

  async refineItinerary(
    itinerary: ItineraryResponse,
    feedback: string,
    model: string = 'llama-3.1-8b-q4'
  ): Promise<ItineraryResponse> {
    const prompt = `${this.systemPrompt}\n\nCurrent Itinerary: ${JSON.stringify(itinerary)}\n\nUser Feedback: ${feedback}\n\nRefined itinerary in JSON format:`;
    
    const response = await this.callLLM(prompt, model);
    
    try {
      const parsed = JSON.parse(response);
      return ItinerarySchema.parse(parsed);
    } catch (error) {
      throw new Error(`Failed to parse refined itinerary: ${error}`);
    }
  }

  private async callLLM(prompt: string, model: string): Promise<string> {
    // MLC-LLM integration will be added here
    // For now, return placeholder
    console.log(`[PlannerAgent] Calling LLM with model: ${model}`);
    return '{}';
  }
}