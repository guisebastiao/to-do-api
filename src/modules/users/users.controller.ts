import { CreateUserRequest } from "@/modules/users/dto/request/create-user-request";
import { Controller, Post, Body, HttpStatus, HttpCode, Get } from "@nestjs/common";
import { UserResponse } from "@/modules/users/dto/response/user-response";
import { SuccessResponse } from "@/common/dto/response/success-response";
import { AuthUser } from "@/common/decorators/auth-user.decorator";
import { type User } from "@/database/generated/prisma/browser";
import { UsersService } from "@/modules/users/users.service";
import { Public } from "@/common/decorators/auth.decorator";

@Controller("/users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post("/register")
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserRequest): Promise<SuccessResponse<UserResponse>> {
    const response = await this.usersService.create(dto);
    return SuccessResponse.of(response);
  }

  @Get("/me")
  @HttpCode(HttpStatus.OK)
  me(@AuthUser() user: User): SuccessResponse<UserResponse> {
    const response = this.usersService.me(user);
    return SuccessResponse.of(response);
  }
}
