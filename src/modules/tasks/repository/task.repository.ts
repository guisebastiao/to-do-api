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

  public async findAllTasksByUser(
    user: User,
    { page, limit, search, order, sortBy }: FindTasksQuery,
  ): Promise<Task[]> {
    return await this.prisma.task.findMany({
      where: {
        user: {
          id: user.id,
        },
        ...(search && {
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
        }),
      },
      orderBy:
        sortBy === "completed"
          ? [{ completed: "desc" }, { createdAt: order }]
          : [{ createdAt: order }],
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
