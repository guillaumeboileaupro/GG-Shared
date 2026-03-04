import type { JsonValue } from "./json-value";

export interface ApiErrorDto {
  code: string;
  message: string;
  details?: JsonValue;
}

export interface ApiResponseDto<T> {
  data?: T;
  error?: ApiErrorDto;
}
