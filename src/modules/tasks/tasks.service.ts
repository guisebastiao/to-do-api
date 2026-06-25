import { UpdateTaskRequest } from "@/modules/tasks/dto/request/update-task-response";
import { CreateTaskRequest } from "@/modules/tasks/dto/request/create-task-request";
import { FindTasksQuery } from "@/modules/tasks/dto/request/find-tasks-query";
import { TaskRepository } from "@/modules/tasks/repository/task.repository";
import { TaskResponse } from "@/modules/tasks/dto/response/task-response";
import { PagingResponse } from "@/common/dto/response/paging-response";
import { ListResponse } from "@/common/dto/response/list-response";
import { TaskMapper } from "@/modules/tasks/mapper/task.mapper";
import { Injectable, NotFoundException } from "@nestjs/common";
import { User } from "@/database/generated/prisma/client";

@Injectable()
export class TasksService {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly taskMapper: TaskMapper,
  ) {}

  async create(dto: CreateTaskRequest, user: User): Promise<TaskResponse> {
    const task = await this.taskRepository.createTask(dto, user);
    return this.taskMapper.toResponse(task);
  }

  async findAll(user: User, query: FindTasksQuery): Promise<ListResponse<TaskResponse>> {
    const [tasks, count] = await Promise.all([
      this.taskRepository.findAllTasksByUser(user, query),
      this.taskRepository.countTasksByUser(user),
    ]);

    const taskResponses = tasks.map((task) => this.taskMapper.toResponse(task));

    const paging = PagingResponse.of(
      count,
      Math.ceil(count / query.limit),
      query.page,
      query.limit,
    );

    return ListResponse.of(taskResponses, paging);
  }

  async findOne(user: User, taskId: string): Promise<TaskResponse> {
    const task = await this.taskRepository.findTaskByIdAndUser(taskId, user);

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    return this.taskMapper.toResponse(task);
  }

  async update(user: User, taskId: string, dto: UpdateTaskRequest): Promise<TaskResponse> {
    const task = await this.taskRepository.findTaskByIdAndUser(taskId, user);

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    const updatedTask = await this.taskRepository.updateUserTask(task.id, user, dto);
    return this.taskMapper.toResponse(updatedTask);
  }

  async remove(user: User, taskId: string): Promise<void> {
    const task = await this.taskRepository.findTaskByIdAndUser(taskId, user);

    if (!task) {
      throw new NotFoundException("Task not found");
    }

    await this.taskRepository.deleteUserTask(task.id, user);
  }
}
