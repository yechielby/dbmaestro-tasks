export enum TaskStatus {
  Done = 'done',
  Pending = 'pending'
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}
