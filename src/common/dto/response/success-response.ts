export class SuccessResponse<T> {
  constructor(
    public readonly status: string,
    public readonly data: T,
  ) {}

  public static of<T>(data: T): SuccessResponse<T> {
    return new SuccessResponse("success", data);
  }
}
