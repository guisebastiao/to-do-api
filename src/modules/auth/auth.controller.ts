import { Controller, Post, Body, HttpStatus, HttpCode, Res } from "@nestjs/common";
import { SuccessResponse } from "@/common/dto/response/success-response";
import { LoginRequest } from "@/modules/auth/dto/request/login-request";
import { COOKIE_NAME, JWT_DURATION } from "@/common/constants";
import { Public } from "@/common/decorators/auth.decorator";
import { AuthService } from "@/modules/auth/auth.service";
import { type Response } from "express";

@Controller("/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post("/login")
  @HttpCode(HttpStatus.OK)
  async login(
    @Res({ passthrough: true }) response: Response,
    @Body() dto: LoginRequest,
  ): Promise<SuccessResponse<null>> {
    const token = await this.authService.login(dto);

    response.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: JWT_DURATION,
    });

    return SuccessResponse.of(null);
  }

  @Post("/logout")
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) response: Response): SuccessResponse<null> {
    response.clearCookie(COOKIE_NAME, {
      path: "/",
    });

    return SuccessResponse.of(null);
  }
}
