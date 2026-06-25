export class PagingResponse {
  public totalItems: number;
  public totalPages: number;
  public currentPage: number;
  public itemsPerPage: number;

  constructor(totalItems: number, totalPages: number, currentPage: number, itemsPerPage: number) {
    this.totalItems = totalItems;
    this.totalPages = totalPages;
    this.currentPage = currentPage;
    this.itemsPerPage = itemsPerPage;
  }

  public static of(
    totalItems: number,
    totalPages: number,
    currentPage: number,
    itemsPerPage: number,
  ): PagingResponse {
    return new PagingResponse(totalItems, totalPages, currentPage, itemsPerPage);
  }
}
