export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  timestamp: string;
}

export function apiSuccess<T>(data: T, status = 200, headers?: HeadersInit): Response {
  const body: ApiResponse<T> = {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  };

  return Response.json(body, { status, headers });
}

export function apiError(
  message: string,
  status = 400,
  code = "BAD_REQUEST",
  headers?: HeadersInit
): Response {
  const body: ApiResponse<never> = {
    success: false,
    error: message,
    code,
    timestamp: new Date().toISOString(),
  };

  return Response.json(body, { status, headers });
}
