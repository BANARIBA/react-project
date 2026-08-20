import { Controller } from '@nestjs/common';
import { ProsConsService } from './pros-cons.service';

@Controller('pros-cons')
export class ProsConsController {
  constructor(private readonly prosConsService: ProsConsService) {}
}
