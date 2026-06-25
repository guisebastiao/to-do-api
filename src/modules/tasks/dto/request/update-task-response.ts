import { CreateTaskRequest } from "@/modules/tasks/dto/request/create-task-request";
import { PartialType } from "@nestjs/mapped-types";
import { IsBoolean } from "class-validator";

export class UpdateTaskRequest extends PartialType(CreateTaskRequest) {
  @IsBoolean()
  completed?: boolean;
}
