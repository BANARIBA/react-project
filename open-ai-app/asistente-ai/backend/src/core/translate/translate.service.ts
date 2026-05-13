import { Injectable } from '@nestjs/common';
import { GenerateTranslationDto } from './dtos';
import { ChatGptConnectionService } from '../../common/ai-api-connections/chat-gpt-connection.service';
import { TraductionResult } from './types';

@Injectable()
export class TranslateService {
  constructor(
    private readonly chatGptConnectionService: ChatGptConnectionService,
  ) {}

  public async generateTranslation(
    generateTranslationDto: GenerateTranslationDto,
  ): Promise<TraductionResult> {
    const completion =
      await this.chatGptConnectionService.openAIClient.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `Traduce el siguiente texto al idioma ${generateTranslationDto.lang}:${generateTranslationDto.text}`,
          },
        ],
        model: 'gpt-5.4', //'gpt-5.5',
        temperature: 0.3,
        max_completion_tokens: 250,
      });
    return { traduction: completion.choices[0].message.content || '' };
  }
}
