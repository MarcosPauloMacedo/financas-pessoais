import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

interface OpenAiMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenAiResponse {
  content: string;
  raw: unknown;
}

@Injectable()
export class OpenAiService {
  private readonly apiKey = process.env.OPENAI_API_KEY;
  private readonly baseUrl = process.env.OPENAI_API_URL;

  async sendChatCompletion(
    messages: OpenAiMessage[],
    model = 'gpt-4.1-mini',
    temperature = 0.7,
  ): Promise<OpenAiResponse> {
    if (!this.apiKey) {
      throw new HttpException(
        'OpenAI API key is not configured.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens: 600,
      }),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      throw new HttpException(
        `OpenAI request failed with status ${response.status}`,
        HttpStatus.BAD_GATEWAY,
      );
    }

    const content =
      payload?.choices?.[0]?.message?.content ??
      'OpenAI retornou uma resposta vazia.';

    return {
      content,
      raw: payload,
    };
  }
}
