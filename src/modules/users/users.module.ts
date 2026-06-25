import { UserRepository } from "@/modules/users/repository/user.repository";
import { UsersController } from "@/modules/users/users.controller";
import { UserMapper } from "@/modules/users/mapper/user.mapper";
import { UsersService } from "@/modules/users/users.service";
import { Module } from "@nestjs/common";

@Module({
  controllers: [UsersController],
  providers: [UsersService, UserRepository, UserMapper],
  exports: [UserRepository],
})
export class UsersModule {}
