import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CheckOrthographyDto {
  @IsNotEmpty()
  @IsString()
  public readonly prompt!: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @Min(0)
  public readonly max_tokens!: number;
}
