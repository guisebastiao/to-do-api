import { ClassValidatorException } from "@/common/exceptions/class-validator.exception";
import { HttpExceptionFilter } from "@/common/exceptions/exception.filter";
import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";
import { AppModule } from "@/app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const FRONTEND_URL = process.env.FRONTEND_URL ?? "http://localhost:3000";
  const PORT = process.env.PORT ?? 8000;

  app.enableCors({
    origin: FRONTEND_URL,
    credentials: true,
  });

  app.use(cookieParser());

  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: (errors) => new ClassValidatorException("Validation error", errors),
    }),
  );

  await app.listen(PORT);
  console.info(`🚀 Server is running on http://localhost:${PORT}`);
}
bootstrap();
