import { Module } from '@nestjs/common';
import { ProsConsDisscuserService } from './pros-cons-disscuser.service';
import { ProsConsDisscuserController } from './pros-cons-disscuser.controller';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [ProsConsDisscuserController],
  providers: [ProsConsDisscuserService],
})
export class ProsConsDisscuserModule {}
