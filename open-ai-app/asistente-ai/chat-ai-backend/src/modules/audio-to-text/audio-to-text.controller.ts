import { Controller } from '@nestjs/common';
import { AudioToTextService } from './audio-to-text.service';

@Controller('audio-to-text')
export class AudioToTextController {
  constructor(private readonly audioToTextService: AudioToTextService) {}
}
