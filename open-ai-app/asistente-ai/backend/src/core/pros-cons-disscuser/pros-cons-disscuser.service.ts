import { Injectable } from '@nestjs/common';
import { ProsConsDisscuserDto } from './dtos';
import { ChatGptConnectionService } from '../../common/ai-api-connections/chat-gpt-connection.service';
import { ProsConsDiscusserResponse } from './types';

@Injectable()
export class ProsConsDisscuserService {
  constructor(
    private readonly chatGptConnectionService: ChatGptConnectionService,
  ) {}

  public async generateComparison(
    prosConsDisscuserDto: ProsConsDisscuserDto,
  ): Promise<ProsConsDiscusserResponse> {
    const response =
      await this.chatGptConnectionService.openAIClient.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `
                    Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
                    la respuesta debe de ser en formato markdown,
                    los pros y contras deben de estar en una lista,
                `,
          },
          {
            role: 'user',
            content: prosConsDisscuserDto.prompt,
          },
        ],
        model: 'gpt-5.4', //'gpt-5.5',
        temperature: 0.3,
        max_completion_tokens: prosConsDisscuserDto.maxTokens || 300,
      });
    return response.choices[0].message as ProsConsDiscusserResponse;
  }

  public async generateStreamComparison(
    prosConsDisscuserDto: ProsConsDisscuserDto,
  ) {
    return await this.chatGptConnectionService.openAIClient.chat.completions.create(
      {
        messages: [
          {
            role: 'system',
            content: `
                    Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
                    la respuesta debe de ser en formato markdown,
                    los pros y contras deben de estar en una lista,
                `,
          },
          {
            role: 'user',
            content: prosConsDisscuserDto.prompt,
          },
        ],
        model: 'gpt-5.4', //'gpt-5.5',
        temperature: 0.3,
        max_completion_tokens: prosConsDisscuserDto.maxTokens || 300,
        stream: true,
      },
    );
  }
}
