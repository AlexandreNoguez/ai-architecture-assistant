import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../shared/database/prisma.service";
import type { Project } from "../domain/project.entity";
import type { CreateProjectInput, ProjectRepository } from "../domain/project.repository";

@Injectable()
export class PrismaProjectRepository implements ProjectRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateProjectInput): Promise<Project> {
    return this.prisma.project.create({
      data: {
        name: input.name,
        description: input.description
      }
    });
  }

  async findById(id: string): Promise<Project | null> {
    return this.prisma.project.findUnique({
      where: { id }
    });
  }

  async list(): Promise<Project[]> {
    return this.prisma.project.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });
  }
}
