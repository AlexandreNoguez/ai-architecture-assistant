import { Injectable } from "@nestjs/common";
import { Client } from "minio";
import { EnvService } from "../../../shared/config/env.service";
import type { ObjectStoragePort, PutObjectInput } from "../domain/object-storage.port";

@Injectable()
export class MinioObjectStorageService implements ObjectStoragePort {
  private readonly client: Client;

  constructor(env: EnvService) {
    this.client = new Client({
      endPoint: env.minioEndpoint,
      port: env.minioPort,
      useSSL: env.minioUseSsl,
      accessKey: env.minioAccessKey,
      secretKey: env.minioSecretKey
    });
  }

  async putObject(input: PutObjectInput): Promise<void> {
    await this.ensureBucket(input.bucket);

    await this.client.putObject(input.bucket, input.key, input.body, input.body.length, {
      "Content-Type": input.contentType
    });
  }

  private async ensureBucket(bucket: string): Promise<void> {
    const exists = await this.client.bucketExists(bucket);

    if (!exists) {
      await this.client.makeBucket(bucket);
    }
  }
}
