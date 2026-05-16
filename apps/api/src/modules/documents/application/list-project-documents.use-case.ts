import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { Document } from "../domain/document.entity";
import { DOCUMENT_REPOSITORY, type DocumentRepository } from "../domain/document.repository";
import { PROJECT_REPOSITORY, type ProjectRepository } from "../../projects/domain/project.repository";

@Injectable()
export class ListProjectDocumentsUseCase {
  constructor(
    @Inject(PROJECT_REPOSITORY)
    private readonly projectRepository: ProjectRepository,
    @Inject(DOCUMENT_REPOSITORY)
    private readonly documentRepository: DocumentRepository
  ) {}

  async execute(projectId: string): Promise<Document[]> {
    const project = await this.projectRepository.findById(projectId);

    if (!project) {
      throw new NotFoundException("Project not found.");
    }

    return this.documentRepository.listByProject(projectId);
  }
}
