import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { UserRepository } from "@/modules/users/repository/user.repository";
import { LoginRequest } from "@/modules/auth/dto/request/login-request";
import { User } from "@/database/generated/prisma/browser";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
  ) {}

  async login(dto: LoginRequest): Promise<string> {
    const user = await this.userRepository.findUserByEmail(dto.email);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    const isMatch = await bcrypt.compare(dto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.jwtService.sign({ sub: user.email });
  }

  async validateToken(token: string): Promise<User> {
    try {
      const decoded = this.jwtService.verify(token);

      const user = await this.userRepository.findUserByEmail(decoded.sub);

      if (!user) {
        throw new NotFoundException("User not found");
      }

      return user;
    } catch {
      throw new UnauthorizedException("Invalid or expired token");
    }
  }
}
