import { PagingResponse } from "@/common/dto/response/paging-response";

export class ListResponse<T> {
  list: T[];
  paging: PagingResponse;

  constructor(list: T[], paging: PagingResponse) {
    this.list = list;
    this.paging = paging;
  }

  public static of<T>(list: T[], paging: PagingResponse): ListResponse<T> {
    return new ListResponse(list, paging);
  }
}
