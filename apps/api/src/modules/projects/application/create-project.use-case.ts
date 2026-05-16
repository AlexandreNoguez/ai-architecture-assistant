import { Inject, Injectable } from "@nestjs/common";
import { z } from "zod";
import type { Project } from "../domain/project.entity";
import { PROJECT_REPOSITORY, type ProjectRepository } from "../domain/project.repository";

export const createProjectInputSchema = z.object({
  name: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional()
});

export type CreateProjectUseCaseInput = z.infer<typeof createProjectInputSchema>;

@Injectable()
export class CreateProjectUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository
  ) {}

  async execute(input: CreateProjectUseCaseInput): Promise<Project> {
    const data = createProjectInputSchema.parse(input);

    return this.projectRepository.create({
      name: data.name,
      description: data.description
    });
  }
}
