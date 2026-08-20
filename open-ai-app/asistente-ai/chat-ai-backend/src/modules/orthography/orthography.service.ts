import { Injectable } from '@nestjs/common';
import { CheckOrthographyDto } from './dtos';

@Injectable()
export class OrthographyService {
  public checkOrthography(checkOrthographyDto: CheckOrthographyDto) {
    return checkOrthographyDto;
  }
}
