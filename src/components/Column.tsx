import type { DragEvent } from "react";
import type { Task, Column as ColumnType, TaskStatus } from "../types";
import TaskCard from "./TaskCard";

interface Props {
  column: ColumnType;
  tasks: Task[];
  onDelete: (id: string) => void;
  onMove: (id: string, status: TaskStatus) => void;
  onDragStart: (task: Task, e?: DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
  onDrop: (status: TaskStatus, draggedId?: string) => void;
  draggedTask: Task | null;
  dragOverColumn: string | null;
  setDragOverColumn: (status: TaskStatus | null) => void;
  openModal: () => void;
}

export default function Column({
  column,
  tasks,
  onDelete,
  onMove,
  onDragStart,
  onDragEnd,
  onDrop,
  draggedTask,
  dragOverColumn,
  setDragOverColumn,
  openModal,
}: Props) {
  const getStatusDotColor = (status: TaskStatus) => {
    switch (status) {
      case "todo":
        return "bg-red-400";
      case "progress":
        return "bg-yellow-400";
      case "done":
        return "bg-green-400";
      default:
        return "bg-gray-400";
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const id = e.dataTransfer?.getData("text/plain");
    onDrop(column.status, id || undefined);
    setDragOverColumn(null);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOverColumn(column.status);
      }}
      onDragLeave={() => setDragOverColumn(null)}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center">
          <span
            className={`w-3 h-3 rounded-full mr-3 ${getStatusDotColor(
              column.status
            )}`}
          ></span>
          {column.title}
          <span className="ml-3 bg-gray-100 text-gray-700 text-sm font-medium px-2 py-1 rounded-full">
            {tasks.length}
          </span>
        </h2>
        <button
          onClick={openModal}
          className="w-8 h-8 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold"
        >
          +
        </button>
      </div>

      <div
        className={`space-y-3 min-h-[400px] p-2 rounded-lg transition-colors ${
          dragOverColumn === column.status
            ? "bg-blue-50 border-2 border-blue-300 border-dashed"
            : ""
        }`}
      >
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onMove={onMove}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
              draggedTask={draggedTask}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-400">
            <div className="text-4xl mb-2">📝</div>
            <p>No tasks yet</p>
            <p className="text-sm ">Drag tasks here or add new ones</p>
          </div>
        )}
      </div>
    </div>
  );
}
