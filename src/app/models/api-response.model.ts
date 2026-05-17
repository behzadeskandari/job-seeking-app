export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: { [key: string]: string[] };
  statusCode?: number;
  timestamp?: string;
  path?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  meta?: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

export interface ErrorResponse {
  status: number;
  message: string;
  error: string;
  timestamp: string;
  path: string;
}
