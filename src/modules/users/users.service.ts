import { CreateUserRequest } from "@/modules/users/dto/request/create-user-request";
import { UserRepository } from "@/modules/users/repository/user.repository";
import { UserResponse } from "@/modules/users/dto/response/user-response";
import { UserMapper } from "@/modules/users/mapper/user.mapper";
import { ConflictException, Injectable } from "@nestjs/common";
import { User } from "@/database/generated/prisma/client";
import { SALT } from "@/common/constants";
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly userMapper: UserMapper,
  ) {}

  async create(dto: CreateUserRequest): Promise<UserResponse> {
    const existsUser = await this.userRepository.findUserByEmail(dto.email);

    if (existsUser) {
      throw new ConflictException("User with this email already exists");
    }

    dto.password = await bcrypt.hash(dto.password, SALT);

    const user = await this.userRepository.createUser(dto);

    return this.userMapper.toResponse(user);
  }

  me(user: User): UserResponse {
    return this.userMapper.toResponse(user);
  }
}
