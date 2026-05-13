import { Type } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class ProsConsDisscuserDto {
  @IsNotEmpty()
  @IsString()
  public readonly prompt!: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  public readonly maxTokens?: number;
}
