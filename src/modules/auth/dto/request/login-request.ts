import { IsString, IsEmail, IsNotEmpty, MaxLength, Length } from "class-validator";

export class LoginRequest {
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}
