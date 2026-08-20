import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  @IsString()
  public name!: string;
  @IsNotEmpty()
  @IsString()
  public description!: string;
  @IsNotEmpty()
  @IsString()
  public project_id!: string;
}
