import type { Task, TaskStatus } from "../types";
import type { DragEvent } from "react";

interface Props {
  task: Task;
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;

  onDragStart: (task: Task, e?: DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
  draggedTask: Task | null;
}

export default function TaskCard({
  task,
  onDelete,
  onMove,
  onDragStart,
  onDragEnd,
  draggedTask,
}: Props) {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case "todo":
        return "bg-red-50 border-red-300 hover:bg-red-100";
      case "progress":
        return "bg-yellow-50 border-yellow-300 hover:bg-yellow-100";
      case "done":
        return "bg-green-50 border-green-300 hover:bg-green-100";
      default:
        return "bg-gray-50 border-gray-300";
    }
  };

  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer?.setData("text/plain", task.id);
    e.dataTransfer!.effectAllowed = "move";
    onDragStart(task, e);
  };

  const handleDragEnd = () => {
    onDragEnd();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`p-4 rounded-lg border-2 cursor-move transition-all duration-200 ${getStatusColor(
        task.status
      )} ${
        draggedTask?.id === task.id
          ? "opacity-50 rotate-2"
          : "hover:shadow-md hover:scale-105"
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800">{task.title}</h3>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:text-red-700 text-sm"
        >
          X
        </button>
      </div>
      <p className="text-gray-600 text-sm mb-3">{task.description}</p>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">
          {task.createdAt.toLocaleDateString("id-ID")}
        </span>
        <div className="flex space-x-1">
          {task.status != "todo" && (
            <button
              onClick={() =>
                onMove(
                  task.id,
                  task.status === "progress" ? "todo" : "progress"
                )
              }
              className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
            >
              ←
            </button>
          )}
          {task.status !== "done" && (
            <button
              onClick={() =>
                onMove(task.id, task.status === "todo" ? "progress" : "done")
              }
              className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
            >
              →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
