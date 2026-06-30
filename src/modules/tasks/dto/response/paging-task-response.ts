import { PagingResponse } from "@/common/dto/response/paging-response";

export class PagingTaskResponse extends PagingResponse {
  public completedTaskCount: number;

  constructor(
    totalItems: number,
    totalPages: number,
    currentPage: number,
    itemsPerPage: number,
    completedTaskCount: number,
  ) {
    super(totalItems, totalPages, currentPage, itemsPerPage);
    this.completedTaskCount = completedTaskCount;
  }

  public static ofTask(
    totalItems: number,
    totalPages: number,
    currentPage: number,
    itemsPerPage: number,
    completedTaskCount: number,
  ): PagingTaskResponse {
    return new PagingTaskResponse(
      totalItems,
      totalPages,
      currentPage,
      itemsPerPage,
      completedTaskCount,
    );
  }
}
