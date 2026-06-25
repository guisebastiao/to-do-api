import { TaskRepository } from "@/modules/tasks/repository/task.repository";
import { TasksController } from "@/modules/tasks/tasks.controller";
import { TaskMapper } from "@/modules/tasks/mapper/task.mapper";
import { TasksService } from "@/modules/tasks/tasks.service";
import { Module } from "@nestjs/common";

@Module({
  controllers: [TasksController],
  providers: [TasksService, TaskRepository, TaskMapper],
})
export class TasksModule {}
