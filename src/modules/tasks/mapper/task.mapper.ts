import { TaskResponse } from "@/modules/tasks/dto/response/task-response";
import { Task } from "@/database/generated/prisma/client";
import { Injectable } from "@nestjs/common";

@Injectable()
export class TaskMapper {
  toResponse(task: Task): TaskResponse {
    return new TaskResponse(
      task.id,
      task.title,
      task.description ?? null,
      task.completed,
      task.createdAt,
    );
  }
}
