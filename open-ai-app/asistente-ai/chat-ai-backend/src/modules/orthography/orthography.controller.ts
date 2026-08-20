import { Body, Controller, Post } from '@nestjs/common';
import { OrthographyService } from './orthography.service';
import { CheckOrthographyDto } from './dtos';

@Controller('orthography')
export class OrthographyController {
  constructor(private readonly orthographyService: OrthographyService) {}

  @Post('check')
  public checkOrthography(@Body() checkOrthographyDto: CheckOrthographyDto) {
    return this.orthographyService.checkOrthography(checkOrthographyDto);
  }
}
