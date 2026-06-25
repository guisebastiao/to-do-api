export class FieldErrorResponse {
  public field: string;
  public error: string;

  constructor(field: string, error: string) {
    this.field = field;
    this.error = error;
  }

  public static of(field: string, error: string): FieldErrorResponse {
    return new FieldErrorResponse(field, error);
  }
}
