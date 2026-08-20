import { Module } from '@nestjs/common';
import { ProsConsService } from './pros-cons.service';
import { ProsConsController } from './pros-cons.controller';

@Module({
  controllers: [ProsConsController],
  providers: [ProsConsService],
})
export class ProsConsModule {}
