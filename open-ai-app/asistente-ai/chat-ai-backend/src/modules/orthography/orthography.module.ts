import { Module } from '@nestjs/common';
import { OrthographyService } from './orthography.service';
import { OrthographyController } from './orthography.controller';

@Module({
  controllers: [OrthographyController],
  providers: [OrthographyService],
})
export class OrthographyModule {}
