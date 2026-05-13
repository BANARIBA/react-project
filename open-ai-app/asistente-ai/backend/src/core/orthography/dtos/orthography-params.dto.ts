import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class OrthographyParamsDto {
  @IsNotEmpty()
  @IsString()
  public readonly prompt!: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  public readonly maxTokens?: number;
}
