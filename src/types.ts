export type TaskStatus = "todo" | "progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
}

export interface Column {
  id: string;
  title: string;
  status: TaskStatus;
}
