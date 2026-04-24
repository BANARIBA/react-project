import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class TextToAudioDto {
    @IsNotEmpty()
    @IsString()
    public prompt!: string;
    @IsOptional()
    @IsString()
    public voice?: string;
}