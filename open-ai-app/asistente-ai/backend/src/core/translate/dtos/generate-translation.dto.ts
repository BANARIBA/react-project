import { IsNotEmpty, IsString } from 'class-validator';

export class GenerateTranslationDto {
  @IsNotEmpty()
  @IsString()
  public text!: string;

  @IsNotEmpty()
  @IsString()
  public lang!: string;
}
