import { Module } from '@nestjs/common';
import { OrthographyService } from './orthography.service';
import { OrthographyController } from './orthography.controller';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [OrthographyController],
  providers: [OrthographyService],
})
export class OrthographyModule {}
