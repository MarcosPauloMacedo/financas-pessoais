import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';

export class AssistantQueryDto {
  @IsString()
  @IsNotEmpty()
  question: string;

  @IsInt()
  @Min(1)
  @Max(12)
  @IsOptional()
  month?: number;

  @IsInt()
  @Min(1900)
  @IsOptional()
  year?: number;
}
