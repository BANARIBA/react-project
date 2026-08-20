import { Controller } from '@nestjs/common';
import { TextToAudioService } from './text-to-audio.service';

@Controller('text-to-audio')
export class TextToAudioController {
  constructor(private readonly textToAudioService: TextToAudioService) {}
}
