import { Module } from '@nestjs/common';
import { TextToAudioService } from './text-to-audio.service';
import { TextToAudioController } from './text-to-audio.controller';

@Module({
  controllers: [TextToAudioController],
  providers: [TextToAudioService],
})
export class TextToAudioModule {}
