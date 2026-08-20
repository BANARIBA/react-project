import { IsNotEmpty, IsString } from 'class-validator';

export class CreateProjectDto {
  @IsNotEmpty()
  @IsString()
  public project_name!: string;
  @IsNotEmpty()
  @IsString()
  public client_name!: string;
  @IsNotEmpty()
  @IsString()
  public description!: string;
}
