import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  UploadedFile,
  UseInterceptors
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ListProjectDocumentsUseCase } from "../application/list-project-documents.use-case";
import { UploadDocumentUseCase } from "../application/upload-document.use-case";

@Controller("projects/:projectId/documents")
export class DocumentsController {
  constructor(
    private readonly listProjectDocumentsUseCase: ListProjectDocumentsUseCase,
    private readonly uploadDocumentUseCase: UploadDocumentUseCase
  ) {}

  @Get()
  async listDocuments(@Param("projectId") projectId: string) {
    return this.listProjectDocumentsUseCase.execute(projectId);
  }

  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async uploadDocument(
    @Param("projectId") projectId: string,
    @UploadedFile() file?: Express.Multer.File
  ) {
    if (!file) {
      throw new BadRequestException("Upload field `file` is required.");
    }

    return this.uploadDocumentUseCase.execute({
      projectId,
      originalName: file.originalname,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      buffer: file.buffer
    });
  }
}
