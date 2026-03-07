export function createMockResponse<T>(data: T) {
  return { success: true as const, data };
}

export function createMockErrorResponse(code: string, message: string) {
  return { success: false as const, error: { code, message } };
}
