export class PagedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;

  constructor(items: T[], totalCount: number, pageNumber: number, pageSize: number) {
    this.items = items;
    this.totalCount = totalCount;
    this.pageNumber = pageNumber;
    this.pageSize = pageSize;
    this.totalPages = pageSize > 0 ? Math.ceil(totalCount / pageSize) : 0;
    this.hasPreviousPage = pageNumber > 1;
    this.hasNextPage = pageNumber < this.totalPages;
  }
}
