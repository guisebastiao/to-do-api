import { UpdateTaskRequest } from "@/modules/tasks/dto/request/update-task-response";
import { CreateTaskRequest } from "@/modules/tasks/dto/request/create-task-request";
import { FindTasksQuery } from "@/modules/tasks/dto/request/find-tasks-query";
import { TaskResponse } from "@/modules/tasks/dto/response/task-response";
import { SuccessResponse } from "@/common/dto/response/success-response";
import { ListResponse } from "@/common/dto/response/list-response";
import { AuthUser } from "@/common/decorators/auth-user.decorator";
import { type User } from "@/database/generated/prisma/client";
import { TasksService } from "@/modules/tasks/tasks.service";
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Delete,
  HttpCode,
  HttpStatus,
} from "@nestjs/common";

@Controller("tasks")
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @AuthUser() user: User,
    @Body() dto: CreateTaskRequest,
  ): Promise<SuccessResponse<TaskResponse>> {
    const data = await this.tasksService.create(dto, user);
    return SuccessResponse.of(data);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll(
    @AuthUser() user: User,
    @Query() query: FindTasksQuery,
  ): Promise<SuccessResponse<ListResponse<TaskResponse>>> {
    const data = await this.tasksService.findAll(user, query);
    return SuccessResponse.of(data);
  }

  @Get(":taskId")
  async findOne(
    @AuthUser() user: User,
    @Param("taskId") taskId: string,
  ): Promise<SuccessResponse<TaskResponse>> {
    const data = await this.tasksService.findOne(user, taskId);
    return SuccessResponse.of(data);
  }

  @Patch(":taskId")
  async update(
    @AuthUser() user: User,
    @Param("taskId") taskId: string,
    @Body() dto: UpdateTaskRequest,
  ): Promise<SuccessResponse<TaskResponse>> {
    const data = await this.tasksService.update(user, taskId, dto);
    return SuccessResponse.of(data);
  }

  @Delete(":taskId")
  async remove(
    @AuthUser() user: User,
    @Param("taskId") taskId: string,
  ): Promise<SuccessResponse<null>> {
    await this.tasksService.remove(user, taskId);
    return SuccessResponse.of(null);
  }
}
