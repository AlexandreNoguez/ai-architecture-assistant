import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { EnvService } from "./shared/config/env.service";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const env = app.get(EnvService);

  app.enableCors();

  await app.listen(env.port, "0.0.0.0");
}

void bootstrap();
