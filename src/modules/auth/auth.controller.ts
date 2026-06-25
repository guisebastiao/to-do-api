import { Controller, Post, Body, HttpStatus, HttpCode } from "@nestjs/common";
import { LoginResponse } from "@/modules/auth/dto/response/login-response";
import { SuccessResponse } from "@/common/dto/response/success-response";
import { LoginRequest } from "@/modules/auth/dto/request/login-request";
import { Public } from "@/common/decorators/auth.decorator";
import { AuthService } from "@/modules/auth/auth.service";

@Controller("/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("/login")
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginRequest): Promise<SuccessResponse<LoginResponse>> {
    const loginResponse = await this.authService.login(dto);
    return SuccessResponse.of(loginResponse);
  }
}
