import { Module } from '@nestjs/common';
import { TextToAudioService } from './text-to-audio.service';
import { TextToAudioController } from './text-to-audio.controller';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [TextToAudioController],
  providers: [TextToAudioService],
})
export class TextToAudioModule {}
