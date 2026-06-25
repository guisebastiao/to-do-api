import { Injectable, CanActivate, ExecutionContext } from "@nestjs/common";
import { AuthService } from "@/modules/auth/auth.service";
import { IS_PUBLIC_KEY } from "@/common/constants";
import { Reflector } from "@nestjs/core";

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

    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.split(" ")[1];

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
