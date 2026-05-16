import { Module } from "@nestjs/common";
import { HealthModule } from "./modules/health/health.module";
import { EnvModule } from "./shared/config/env.module";

@Module({
  imports: [EnvModule, HealthModule]
})
export class AppModule {}
