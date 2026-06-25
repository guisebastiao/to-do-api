import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { User } from "@/database/generated/prisma/client";
import { Request } from "express";

interface AuthenticatedRequest extends Request {
  user: User;
}

export const AuthUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
  return request.user;
});
