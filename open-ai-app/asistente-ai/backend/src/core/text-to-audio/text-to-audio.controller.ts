import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { TextToAudioService } from './text-to-audio.service';
import { TextToAudioDto } from './dtos';
import type { Response } from 'express';

@Controller('text-to-audio')
export class TextToAudioController {
  constructor(private readonly textToAudioService: TextToAudioService) {}

  @Post('generate-audio')
  public async generateAudio(
    @Body() textToAudioDto: TextToAudioDto,
    @Res() response: Response,
  ) {
    const filePath =
      await this.textToAudioService.generateAudio(textToAudioDto);
    response.setHeader('Content-Type', 'audio/mp3');
    response.status(HttpStatus.OK);
    response.sendFile(filePath);
  }

  @Get('find-audio/:id')
  public findAudio(@Param('id') id: string, @Res() response: Response) {
    const filePath = this.textToAudioService.findAudio(id);
    response.setHeader('Content-Type', 'audio/mp3');
    response.status(HttpStatus.OK);
    response.sendFile(filePath);
  }
}
