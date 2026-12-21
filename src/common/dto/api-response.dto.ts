export class ApiResponse<T> {
  success: boolean;
  code?: string | null;
  message?: string | null;
  data?: T | null;

  constructor(partial: Partial<ApiResponse<T>>) {
    Object.assign(this, partial);
  }

  static successResponse<T>(data: T, message?: string): ApiResponse<T> {
    return new ApiResponse<T>({
      success: true,
      data,
      message: message ?? null,
    });
  }

  static failResponse<T>(message: string, code?: string): ApiResponse<T> {
    return new ApiResponse<T>({
      success: false,
      code: code ?? null,
      message,
    });
  }
}
