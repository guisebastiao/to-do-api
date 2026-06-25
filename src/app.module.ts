import { UsersModule } from "@/modules/users/users.module";
import { TasksModule } from "@/modules/tasks/tasks.module";
import { AuthModule } from "@/modules/auth/auth.module";
import { PrismaModule } from "@/database/prisma.module";
import { AuthGuard } from "@/common/guards/auth.guard";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { Module } from "@nestjs/common";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    UsersModule,
    TasksModule,
    AuthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
