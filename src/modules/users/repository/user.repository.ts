import { CreateUserRequest } from "@/modules/users/dto/request/create-user-request";
import { PrismaService } from "@/database/prisma.service";
import { User } from "@/database/generated/prisma/client";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async createUser(dto: CreateUserRequest): Promise<User> {
    return await this.prisma.user.create({
      data: { ...dto },
    });
  }

  public async findUserByEmail(email: string): Promise<User | null> {
    return await this.prisma.user.findUnique({
      where: { email },
    });
  }
}
