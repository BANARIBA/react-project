import { Controller } from '@nestjs/common';
import { ImageGenerationService } from './image-generation.service';

@Controller('image-generation')
export class ImageGenerationController {
  constructor(private readonly imageGenerationService: ImageGenerationService) {}
}
