import { Body, Controller, Get, HttpStatus, Param, Post, Res } from '@nestjs/common';
import { GptService } from './gpt.service';
import { OrthographyCheckDto, ProsConsDiscusserDto, TextToAudioDto, TranslateDto } from './dtos';
import type { Response } from 'express';

@Controller('gpt')
export class GptController {
  constructor(private readonly gptService: GptService) {}
  
  @Post('orthography-check')
  public orthographyCheck(@Body() othographyCheckDto: OrthographyCheckDto) {
    return this.gptService.orthographyCheck(othographyCheckDto);
  }

  @Post('pros-cons-discusser')
  public prosConsDiscusser(@Body() prosConsDiscusserDto: ProsConsDiscusserDto) {
    return this.gptService.prosConsDiscusser(prosConsDiscusserDto);
  }

  @Post('pros-cons-discusser-stream')
  public async proConsDiscusserStream(
    @Body() prosConsDiscusserDto: ProsConsDiscusserDto,
    @Res() response: Response,
  ) {
    const stream = await this.gptService.proConsDiscusserStream(prosConsDiscusserDto);
    response.setHeader('Content-Type', 'application/json');
    response.status(HttpStatus.OK);
    for await(const chunk of stream) {
      const peace = chunk.choices[0].delta.content || '';
      // console.log(peace);
      response.write(peace);
    }
    response.end();
  }

  @Post('translate')
  public translateText (
    @Body() translateDto: TranslateDto
  ) {
    console.log('Ejecuta')
    return this.gptService.translateText(translateDto);
  }

  @Post('text-to-audio')
  public async textToAudio (
    @Body() textToAudioDto: TextToAudioDto,
    @Res() response: Response,
  ) {
    const filePath = await this.gptService.textToAudio(textToAudioDto);
    response.setHeader('Content-Type', 'audio/mp3');
    response.status(HttpStatus.OK);
    response.sendFile(filePath);
  }

  @Get('get-text-to-audio/:fieldId')
  public getTextToAudio(
    @Param('fieldId') fieldId: string,
    @Res() response: Response,
  ) {
    const filePath = this.gptService.getTextToAudio(fieldId);
    response.setHeader('Content-Type', 'audio/mp3');
    response.status(HttpStatus.OK);
    response.sendFile(filePath);
  }
}
