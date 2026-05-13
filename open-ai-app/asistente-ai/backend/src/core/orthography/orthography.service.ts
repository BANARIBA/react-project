import { Injectable } from '@nestjs/common';
import { OrthographyParamsDto } from './dtos';
import { ChatGptConnectionService } from '../../common/ai-api-connections/chat-gpt-connection.service';
import { OrthographyResult } from './types';
@Injectable()
export class OrthographyService {
  constructor(
    private readonly chatGptConnectionService: ChatGptConnectionService,
  ) {}

  public async checkOrthographyUsingAIAgent(
    orthographyParamsDto: OrthographyParamsDto,
  ): Promise<OrthographyResult> {
    const completion =
      await this.chatGptConnectionService.openAIClient.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `
              Te seran proveeidos textos en spanish con posibles errores ortográficos y gramaticales,
              las palabras usadas deben existir en el diccionario de la lengua española, y las reglas gramaticales deben ser respetadas.
              Debes de responser en formato JSON.
              tu tarea es corregirlos y retornar informaion soluciones,
              tambien debes de dar un porcerntaje de acierto por el usuario,

              Si no hay erroes, debes de retornar un mensaje de felicitaciones, y un porcentaje de acierto del 100%

              Ejemplo de respuesta:
              {
                userScore: number,
                errors: string[], // ['error -> correccion']
                message: string // Usa emojis para hacer el mensaje mas amigable, y hazlo lo mas motivacional posible
              }
            `,
          },
          {
            role: 'user',
            content: orthographyParamsDto.prompt,
          },
        ],
        model: 'gpt-5.4', //'gpt-5.5',
        temperature: 0.3,
        max_completion_tokens: orthographyParamsDto.maxTokens || 150,
      });
    const openAIResponse: OrthographyResult = JSON.parse(
      completion.choices[0].message.content || '{}',
    ) as OrthographyResult;
    return openAIResponse;
  }
}
