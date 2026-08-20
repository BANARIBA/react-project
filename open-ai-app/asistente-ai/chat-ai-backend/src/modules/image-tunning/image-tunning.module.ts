import { Module } from '@nestjs/common';
import { ImageTunningService } from './image-tunning.service';
import { ImageTunningController } from './image-tunning.controller';

@Module({
  controllers: [ImageTunningController],
  providers: [ImageTunningService],
})
export class ImageTunningModule {}
