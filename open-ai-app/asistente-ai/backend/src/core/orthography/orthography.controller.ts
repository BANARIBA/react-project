import { Body, Controller, Post } from '@nestjs/common';
import { OrthographyService } from './orthography.service';
import { OrthographyParamsDto } from './dtos';

@Controller('orthography')
export class OrthographyController {
  constructor(private readonly orthographyService: OrthographyService) {}

  @Post('check')
  checkOrthography(@Body() orthographyParamsDto: OrthographyParamsDto) {
    return this.orthographyService.checkOrthographyUsingAIAgent(
      orthographyParamsDto,
    );
  }
}
