export interface ApiErrorDto {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiResponseDto<T> {
  data?: T;
  error?: ApiErrorDto;
}
