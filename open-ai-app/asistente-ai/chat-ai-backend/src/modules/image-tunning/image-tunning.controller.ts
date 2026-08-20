import { Controller } from '@nestjs/common';
import { ImageTunningService } from './image-tunning.service';

@Controller('image-tunning')
export class ImageTunningController {
  constructor(private readonly imageTunningService: ImageTunningService) {}
}
