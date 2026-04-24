import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('==> REACT GPT OPEN AI APP <==');
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      forbidUnknownValues: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.enableCors({ origin: ['http://localhost:5173'] });
  app.setGlobalPrefix('/api');
  await app.listen(process.env.PORT ?? 3000);
  logger.log(`Node Server Started on port ${process.env.PORT ?? 3000}`);
}
void bootstrap();
