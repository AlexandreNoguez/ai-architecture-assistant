import { BadRequestException, Body, Controller, Get, Post } from "@nestjs/common";
import { ZodError } from "zod";
import { CreateProjectUseCase } from "../application/create-project.use-case";
import { ListProjectsUseCase } from "../application/list-projects.use-case";

@Controller("projects")
export class ProjectsController {
  constructor(
    private readonly createProjectUseCase: CreateProjectUseCase,
    private readonly listProjectsUseCase: ListProjectsUseCase
  ) {}

  @Get()
  async listProjects() {
    return this.listProjectsUseCase.execute();
  }

  @Post()
  async createProject(@Body() body: unknown) {
    try {
      return await this.createProjectUseCase.execute(body as { name: string; description?: string });
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        throw new BadRequestException(error.flatten());
      }

      throw error;
    }
  }
}
