import { Module } from "@nestjs/common";
import { CreateProjectUseCase } from "./application/create-project.use-case";
import { ListProjectsUseCase } from "./application/list-projects.use-case";
import { PROJECT_REPOSITORY } from "./domain/project.repository";
import { PrismaProjectRepository } from "./infrastructure/prisma-project.repository";
import { ProjectsController } from "./presentation/projects.controller";

@Module({
  controllers: [ProjectsController],
  providers: [
    CreateProjectUseCase,
    ListProjectsUseCase,
    PrismaProjectRepository,
    {
      provide: PROJECT_REPOSITORY,
      useExisting: PrismaProjectRepository
    }
  ],
  exports: [PROJECT_REPOSITORY]
})
export class ProjectsModule {}
