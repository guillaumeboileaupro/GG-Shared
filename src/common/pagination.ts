export interface PaginationQueryDto {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponseDto<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
