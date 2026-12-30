import {
  BadRequestException,
  ClassSerializerInterceptor,
  INestApplication,
  ValidationPipe,
} from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationError } from 'class-validator';
import { AppModule } from './app.module';
import { toScreamingSnake } from './common/utils';

function collectValidationErrors(
  errors: ValidationError[],
): { property: string; constraints: string[] }[] {
  return errors.flatMap((error) => {
    const constraints = Object.values(error.constraints ?? {});
    const current =
      constraints.length > 0 && !/^\d+$/.test(error.property)
        ? [{ property: error.property, constraints }]
        : [];

    return [...current, ...collectValidationErrors(error.children ?? [])];
  });
}

function registerGlobals(app: INestApplication) {
  app.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory: (errors) => {
        const collected = collectValidationErrors(errors);
        const messages = collected.flatMap(({ property, constraints }) =>
          constraints.map(
            (constraint) => `${toScreamingSnake(property)}_${constraint}`,
          ),
        );
        const fields = collected.reduce(
          (prev, curr) => ({
            ...prev,
            [curr.property]: curr.constraints[0],
          }),
          {},
        );
        return new BadRequestException({ messages, fields });
      },
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector), {
      excludeExtraneousValues: true,
    }),
  );
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  registerGlobals(app);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
