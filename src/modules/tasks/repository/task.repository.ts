import { UpdateTaskRequest } from "@/modules/tasks/dto/request/update-task-response";
import { CreateTaskRequest } from "@/modules/tasks/dto/request/create-task-request";
import { FindTasksQuery } from "@/modules/tasks/dto/request/find-tasks-query";
import { Task, User } from "@/database/generated/prisma/client";
import { PrismaService } from "@/database/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class TaskRepository {
  constructor(private readonly prisma: PrismaService) {}

  public async createTask(dto: CreateTaskRequest, user: User): Promise<Task> {
    return await this.prisma.task.create({
      data: {
        ...dto,
        completed: false,
        user: {
          connect: {
            id: user.id,
          },
        },
      },
    });
  }

  public async findAllTasksByUser(user: User, query: FindTasksQuery): Promise<Task[]> {
    const { page = 1, limit = 20, search = "" } = query;

    return await this.prisma.task.findMany({
      where: {
        user: {
          id: user.id,
        },
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
      orderBy: [
        {
          completed: "asc",
        },
        {
          createdAt: "desc",
        },
      ],
      skip: (page - 1) * limit,
      take: limit,
    });
  }

  public async countTasksByUser(user: User): Promise<number> {
    return await this.prisma.task.count({
      where: {
        user: {
          id: user.id,
        },
      },
    });
  }

  public async countTasksCompletedByUser(user: User): Promise<number> {
    return await this.prisma.task.count({
      where: {
        user: {
          id: user.id,
        },
        completed: true,
      },
    });
  }

  public async findTaskByIdAndUser(taskId: string, user: User): Promise<Task | null> {
    return await this.prisma.task.findFirst({
      where: {
        id: taskId,
        user: {
          id: user.id,
        },
      },
    });
  }

  public async updateUserTask(taskId: string, user: User, dto: UpdateTaskRequest): Promise<Task> {
    return await this.prisma.task.update({
      where: {
        id: taskId,
        user: {
          id: user.id,
        },
      },
      data: {
        ...dto,
      },
    });
  }

  public async deleteUserTask(taskId: string, user: User): Promise<Task> {
    return await this.prisma.task.delete({
      where: {
        id: taskId,
        user: {
          id: user.id,
        },
      },
    });
  }
}
