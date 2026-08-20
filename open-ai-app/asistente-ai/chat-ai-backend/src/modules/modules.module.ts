import { Module } from '@nestjs/common';
import { AssistantModule } from './assistant/assistant.module';
import { AudioToTextModule } from './audio-to-text/audio-to-text.module';
import { ImageGenerationModule } from './image-generation/image-generation.module';
import { ImageTunningModule } from './image-tunning/image-tunning.module';
import { OrthographyModule } from './orthography/orthography.module';
import { ProsConsModule } from './pros-cons/pros-cons.module';
import { TextToAudioModule } from './text-to-audio/text-to-audio.module';

@Module({
  imports: [
    AssistantModule,
    AudioToTextModule,
    ImageGenerationModule,
    ImageTunningModule,
    OrthographyModule,
    ProsConsModule,
    TextToAudioModule,
  ],
})
export class ModulesModule {}
