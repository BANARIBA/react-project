import { Module } from '@nestjs/common';
import { AudioToTextService } from './audio-to-text.service';
import { AudioToTextController } from './audio-to-text.controller';

@Module({
  controllers: [AudioToTextController],
  providers: [AudioToTextService],
})
export class AudioToTextModule {}
