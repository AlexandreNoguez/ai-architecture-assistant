import { Module } from "@nestjs/common";
import { DocumentsModule } from "./modules/documents/documents.module";
import { HealthModule } from "./modules/health/health.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { EnvModule } from "./shared/config/env.module";
import { DatabaseModule } from "./shared/database/database.module";

@Module({
  imports: [EnvModule, DatabaseModule, HealthModule, ProjectsModule, DocumentsModule]
})
export class AppModule {}
