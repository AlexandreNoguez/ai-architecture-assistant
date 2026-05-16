import { Global, Module } from "@nestjs/common";
import { ENV_CONFIG } from "./env.constants";
import { EnvService } from "./env.service";
import { validateEnv } from "./env.schema";

@Global()
@Module({
  providers: [
    {
      provide: ENV_CONFIG,
      useFactory: () => validateEnv(process.env)
    },
    EnvService
  ],
  exports: [EnvService]
})
export class EnvModule {}
