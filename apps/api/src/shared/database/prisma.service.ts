import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { EnvService } from "../config/env.service";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor(env: EnvService) {
    super({
      datasources: {
        db: {
          url: env.databaseUrl
        }
      }
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
