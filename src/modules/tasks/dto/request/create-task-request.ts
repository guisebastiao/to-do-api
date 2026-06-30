import { IsNotEmpty, IsOptional, MaxLength } from "class-validator";

export class CreateTaskRequest {
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @IsOptional()
  @MaxLength(2000)
  description?: string;
}
