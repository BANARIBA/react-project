import { Injectable, NotFoundException } from '@nestjs/common';
import { getTextToAudioFileUseCase, orthographyCheckUseCase, proConsDiscusserStreamUseCase, prosConsDiscusserUseCase, textToAudioUseCase, translateTextUseCase } from './use-cases';
import { OrthographyCheckDto, ProsConsDiscusserDto, TextToAudioDto, TranslateDto } from './dtos';
import OpenAI from 'openai';

@Injectable()
export class GptService {
  private open_ai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  public async orthographyCheck(othographyCheckDto: OrthographyCheckDto) {
    const { prompt } = othographyCheckDto;
    return await orthographyCheckUseCase(this.open_ai, { prompt: prompt });
  }

  public async prosConsDiscusser(prosConsDiscusserDto: ProsConsDiscusserDto) {
    return await prosConsDiscusserUseCase(this.open_ai, prosConsDiscusserDto);
  }

  public async proConsDiscusserStream(prosConsDiscusserDto: ProsConsDiscusserDto) {
    return await proConsDiscusserStreamUseCase(this.open_ai, prosConsDiscusserDto);
  }

  public async translateText(translateDto: TranslateDto) {
    return await translateTextUseCase(this.open_ai, translateDto);
  }

  public async textToAudio(textToAudioDto: TextToAudioDto) {
    return await textToAudioUseCase(this.open_ai, textToAudioDto);
  }

  public getTextToAudio (fileId: string) {
    const filePath = getTextToAudioFileUseCase(fileId);
    if (!filePath || filePath.trim() === '') {
      throw new NotFoundException('File not found');
    }
    return filePath;
  }
}
