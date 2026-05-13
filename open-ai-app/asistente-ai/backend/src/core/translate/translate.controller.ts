import { Body, Controller, Post } from '@nestjs/common';
import { TranslateService } from './translate.service';
import { GenerateTranslationDto } from './dtos';

@Controller('translate')
export class TranslateController {
  constructor(private readonly translateService: TranslateService) {}

  @Post('generate-translation')
  generateTranslation(@Body() generateTranslationDto: GenerateTranslationDto) {
    return this.translateService.generateTranslation(generateTranslationDto);
  }
}
