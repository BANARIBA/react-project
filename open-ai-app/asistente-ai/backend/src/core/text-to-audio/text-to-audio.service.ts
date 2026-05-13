import * as path from 'node:path';
import * as fs from 'node:fs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

import { ChatGptConnectionService } from 'src/common/ai-api-connections/chat-gpt-connection.service';
import { voices } from './consts';
import { TextToAudioDto } from './dtos';

@Injectable()
export class TextToAudioService {
  constructor(
    private readonly chatGptConnectionService: ChatGptConnectionService,
  ) {}

  public async generateAudio(textToAudioDto: TextToAudioDto) {
    const folderPath = path.resolve(
      __dirname,
      '../../../generated/text-to-audio/',
    );
    const speechFile = path.resolve(`${folderPath}/${randomUUID()}.mp3`);

    fs.mkdirSync(folderPath, { recursive: true });

    const selectedVoice =
      voices[textToAudioDto.voice as keyof typeof voices] || voices.nova;

    const mp3 =
      await this.chatGptConnectionService.openAIClient.audio.speech.create({
        model: 'tts-1',
        input: textToAudioDto.prompt,
        voice: selectedVoice,
        response_format: 'mp3',
      });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    fs.writeFileSync(speechFile, buffer);

    return speechFile;
  }

  public findAudio(id: string) {
    const folderPath = path.resolve(
      __dirname,
      '../../../generated/text-to-audio/',
    );
    fs.mkdirSync(folderPath, { recursive: true });
    const speechFile = path.resolve(`${folderPath}/${id}.mp3`);
    if (!fs.existsSync(speechFile)) {
      throw new NotFoundException(`El audio con ID ${id} no fue encontrado`);
    }
    return speechFile;
  }
}
