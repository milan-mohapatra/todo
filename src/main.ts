import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get(ConfigService);

  const port = config.get('app.port');
  const env = config.get('app.env');

  console.log(`Starting server in ${env} mode on port ${port}`);
  await app.listen(port);
}
bootstrap();
