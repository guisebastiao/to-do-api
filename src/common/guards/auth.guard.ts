import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";
import { COOKIE_NAME, IS_PUBLIC_KEY } from "@/common/constants";
import { User } from "@/database/generated/prisma/client";
import { AuthService } from "@/modules/auth/auth.service";
import { Reflector } from "@nestjs/core";
import { Request } from "express";

interface RequestAuthenticated extends Request {
  user: User;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestAuthenticated>();
    const token = request.cookies?.[COOKIE_NAME];

    if (!token) {
      return false;
    }

    const user = await this.authService.validateToken(token);

    if (!user) {
      return false;
    }

    request.user = user;
    return true;
  }
}
