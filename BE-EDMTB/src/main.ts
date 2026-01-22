import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import {
  allowedHeaders,
  allowedMethods,
  allowedOrigins,
} from './config/cors.config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: allowedMethods,
    allowedHeaders: allowedHeaders,
  });
  //validaciones sobre los DTOs
  //forbidUnknownValues: true -> si se envian valores que no estan en el DTO, se lanzara un error
  //whitelist: true -> si se envian valores que no estan en el DTO, se eliminan
  //forbidNonWhitelisted: true -> si se envian valores que no estan en el DTO, se lanzara un error
  app.useGlobalPipes(
    new ValidationPipe({
      forbidUnknownValues: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('inventory API')
    .setDescription('API for inventory application backend')
    .setVersion('0.0.1')
    .addBearerAuth(
      {
        type: 'http',
        bearerFormat: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
        scheme: 'Bearer',
      },
      'access-token',
    )
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('swagger', app, documentFactory(), {
    customSiteTitle: 'Inventory API',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      defaultModelsExpandDepth: 0,
    },
  });

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
  const url = await app.getUrl();
  console.log(`Application is running on: ${url}`);
}
bootstrap();
