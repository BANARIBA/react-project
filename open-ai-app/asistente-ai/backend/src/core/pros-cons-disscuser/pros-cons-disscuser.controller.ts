import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { ProsConsDisscuserService } from './pros-cons-disscuser.service';
import { ProsConsDisscuserDto } from './dtos';
import type { Response } from 'express';

@Controller('pros-cons-disscuser')
export class ProsConsDisscuserController {
  constructor(
    private readonly prosConsDisscuserService: ProsConsDisscuserService,
  ) {}

  @Post('generate-comparison')
  public generateComparison(
    @Body() prosConsDisscuserDto: ProsConsDisscuserDto,
  ) {
    return this.prosConsDisscuserService.generateComparison(
      prosConsDisscuserDto,
    );
  }

  @Post('generate-stream-comparison')
  public async generateStreamComparison(
    @Body() prosConsDisscuserDto: ProsConsDisscuserDto,
    @Res() response: Response,
  ) {
    const stream =
      await this.prosConsDisscuserService.generateStreamComparison(
        prosConsDisscuserDto,
      );

    response.setHeader('Content-Type', 'application/json');
    response.status(HttpStatus.OK);
    for await (const chunk of stream) {
      const piece = chunk.choices[0].delta.content || '';
      response.write(piece);
    }
    response.end();
  }
}
