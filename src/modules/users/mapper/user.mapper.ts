import { UserResponse } from "@/modules/users/dto/response/user-response";
import { User } from "@/database/generated/prisma/client";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UserMapper {
  toResponse(user: User): UserResponse {
    return new UserResponse(user.id, user.name, user.email);
  }
}
