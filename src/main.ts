import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Creates, configures, and starts the NestJS application.
 *
 * @returns A promise that resolves after the HTTP server starts listening.
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  /**
   * Validates request bodies using decorators placed on DTO properties.
   *
   * whitelist:
   * Removes properties that do not exist on the DTO.
   *
   * forbidNonWhitelisted:
   * Rejects the request instead of silently removing unknown properties.
   *
   * transform:
   * Converts incoming request values into their declared DTO types
   * when transformation is possible.
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}

/**
 * Start the application.
 *
 * The void operator makes it explicit that bootstrap's promise
 * is intentionally not returned from this module.
 */
void bootstrap();
