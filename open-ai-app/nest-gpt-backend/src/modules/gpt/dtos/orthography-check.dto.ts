import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class OrthographyCheckDto {
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  public readonly prompt!: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  public readonly max_tokens?: number;
}
