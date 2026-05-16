import type { Project } from "./project.entity";

export interface CreateProjectInput {
  name: string;
  description?: string;
}

export interface ProjectRepository {
  create(input: CreateProjectInput): Promise<Project>;
  findById(id: string): Promise<Project | null>;
  list(): Promise<Project[]>;
}

export const PROJECT_REPOSITORY = Symbol("PROJECT_REPOSITORY");
