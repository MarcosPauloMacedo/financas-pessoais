export class AssistantResponseDto {
  assistantMessage: string;
  context: {
    userId: string;
    year: number;
    month: number;
    income: number;
    expense: number;
    balance: number;
    topCategories: Array<{ name: string; amount: number; percentage: number }>;
    recentTransactions: Array<{ description: string; amount: number; type: string; date: string; category: string }>;
  };
  openAiPayload: {
    model: string;
    messages: Array<{ role: string; content: string }>;
    temperature: number;
  };
  rawOpenAiResponse: unknown;
}
