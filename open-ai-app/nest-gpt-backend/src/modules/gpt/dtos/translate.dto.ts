import { IsNotEmpty, IsString } from "class-validator";

export class TranslateDto {
  @IsNotEmpty()
  @IsString()
  public prompt!: string;

  @IsNotEmpty()
  @IsString()
  public lang!: string;
}