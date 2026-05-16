import { Module } from "@nestjs/common";
import { WorkerBootstrapService } from "./worker-bootstrap.service";
import { WorkerEnvService } from "./worker-env.service";

@Module({
  providers: [WorkerEnvService, WorkerBootstrapService]
})
export class WorkerModule {}
