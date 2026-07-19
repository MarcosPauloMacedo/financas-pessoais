import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { UserService } from '../user/user.service';
import { TransactionService } from '../transaction/transaction.service';
import { OpenAiService } from '../openai/openai.service';
import { AssistantQueryDto } from './dto/assistant-query.dto';
import { AssistantResponseDto } from './dto/assistant-response.dto';

type OpenAiMessage = { role: 'system' | 'user' | 'assistant'; content: string };

@Injectable()
export class AssistantService {
  constructor(
    private readonly userService: UserService,
    private readonly transactionService: TransactionService,
    private readonly openAiService: OpenAiService,
  ) {}

  async handleQuery(userId: string, dto: AssistantQueryDto): Promise<AssistantResponseDto> {
    await this.userService.findOne(userId);

    const year = dto.year ?? new Date().getFullYear();
    const month = dto.month ?? new Date().getMonth() + 1;
    const summary = await this.transactionService.getMonthlySummary(userId, year, month);
    const topCategories = this.buildTopCategories(summary.transactions);

    const context = {
      userId,
      year: summary.year,
      month: summary.month,
      income: summary.income,
      expense: summary.expense,
      balance: summary.balance,
      topCategories,
      recentTransactions: this.buildRecentTransactions(summary.transactions),
    };

    const openAiPayload = this.buildOpenAiPayload(dto.question, context);
    const openAiResponse = await this.openAiService.sendChatCompletion(
      openAiPayload.messages,
      openAiPayload.model,
      openAiPayload.temperature,
    );

    return {
      assistantMessage: openAiResponse.content,
      context,
      openAiPayload,
      rawOpenAiResponse: openAiResponse.raw,
    };
  }

  private buildTopCategories(
    transactions: Array<{ amount: number | Prisma.Decimal; category: { name: string } }>,
  ) {
    const categoryMap = transactions.reduce<Record<string, number>>((acc, transaction) => {
      const categoryName = transaction.category?.name ?? 'Unknown';
      const value = Math.abs(Number(transaction.amount));
      acc[categoryName] = (acc[categoryName] ?? 0) + value;
      return acc;
    }, {});

    const totalAmount = Object.values(categoryMap).reduce((sum, amount) => sum + amount, 0);

    return Object.entries(categoryMap)
      .map(([name, amount]) => ({
        name,
        amount,
        percentage: totalAmount > 0 ? Number(((amount / totalAmount) * 100).toFixed(2)) : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 3);
  }

  private buildRecentTransactions(
    transactions: Array<{ description: string; amount: number | Prisma.Decimal; type: string; date: Date; category: { name: string } }>,
  ) {
    return transactions
      .slice(-5)
      .reverse()
      .map((transaction) => ({
        description: transaction.description,
        amount: Number(transaction.amount),
        type: transaction.type,
        date: transaction.date.toISOString(),
        category: transaction.category?.name ?? 'Unknown',
      }));
  }

  private buildOpenAiPayload(question: string, context: Record<string, unknown>) {
    const messages: OpenAiMessage[] = [
      {
        role: 'system',
        content:
          'You are a personal finance assistant. Offer clear, careful, and educational responses that help the user understand their monthly financial health without giving professional investment advice.',
      },
      {
        role: 'user',
        content: question,
      },
      {
        role: 'assistant',
        content: `User financial context: ${JSON.stringify(context)}`,
      },
    ];

    return {
      model: 'gpt-4.1-mini',
      messages,
      temperature: 0.7,
    };
  }
}
