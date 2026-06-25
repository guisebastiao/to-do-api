export class TaskResponse {
  public id: string;
  public title: string;
  public description: string | null;
  public completed: boolean;
  public createdAt: Date;

  constructor(
    id: string,
    title: string,
    description: string | null,
    completed: boolean,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
  }
}
