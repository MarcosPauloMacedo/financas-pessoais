import api from './api';

export interface AssistantQueryPayload {
  question: string;
  month?: number;
  year?: number;
}

export interface AssistantResponse {
  assistantMessage: string;
  context: unknown;
  rawOpenAiResponse: unknown;
}

export async function askAssistant(
  payload: AssistantQueryPayload,
): Promise<AssistantResponse> {
  const { data } = await api.post<AssistantResponse>('/assistant/query', payload);
  return data;
}
