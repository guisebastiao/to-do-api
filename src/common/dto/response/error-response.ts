export class ErrorResponse<T = null> {
  constructor(
    public readonly status: string,
    public readonly code: string,
    public readonly message: string,
    public readonly details?: T | null,
  ) {}

  public static of<T>(code: string, message: string, details?: T): ErrorResponse<T> {
    return new ErrorResponse("error", code, message, details);
  }
}
