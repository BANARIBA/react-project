import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OrthographyModule } from './core/orthography/orthography.module';
import { TranslateModule } from './core/translate/translate.module';
import { CommonModule } from './common/common.module';
import { ProsConsDisscuserModule } from './core/pros-cons-disscuser/pros-cons-disscuser.module';
import { TextToAudioModule } from './core/text-to-audio/text-to-audio.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
    }),
    OrthographyModule,
    TranslateModule,
    CommonModule,
    ProsConsDisscuserModule,
    TextToAudioModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
