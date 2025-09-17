import { useState } from "react";
import type { Task, TaskStatus, Column } from "./types";
import ColumnComponent from "./components/Column";
import AddTaskModal from "./components/AddTaskModel";

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Setup project structure",
      description: "Initialize React project with TypeScript and Tailwind",
      status: "done",
      createdAt: new Date(),
    },
    {
      id: "2",
      title: "Create Kanban components",
      description: "Build reusable components for the kanban board",
      status: "progress",
      createdAt: new Date(),
    },
    {
      id: "3",
      title: "Add drag and drop",
      description: "Implement drag and drop functionality between columns",
      status: "todo",
      createdAt: new Date(),
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);

  const columns: Column[] = [
    { id: "todo", title: "To Do", status: "todo" },
    { id: "progress", title: "In Progress", status: "progress" },
    { id: "done", title: "Done", status: "done" },
  ];

  const addTask = (title: string, description: string, status: TaskStatus) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status,
      createdAt: new Date(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const handleDrop = (newStatus: TaskStatus, draggedId?: string) => {
    if (draggedId) {
      moveTask(draggedId, newStatus);
    } else if (draggedTask && draggedTask.status !== newStatus) {
      moveTask(draggedTask.id, newStatus);
    }
    setDraggedTask(null);
    setDragOverColumn(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Kanban Task Manager
          </h1>
          <p className="text-gray-600">
            Drag & Drop your tasks to organize efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col) => (
            <ColumnComponent
              key={col.id}
              column={col}
              tasks={tasks.filter((t) => t.status === col.status)}
              onDelete={deleteTask}
              onMove={moveTask}
              onDragStart={(task) => setDraggedTask(task)}
              onDragEnd={() => setDraggedTask(null)}
              onDrop={handleDrop}
              draggedTask={draggedTask}
              dragOverColumn={dragOverColumn}
              setDragOverColumn={setDragOverColumn}
              openModal={() => setShowModal(true)}
            />
          ))}
        </div>

        {showModal && (
          <AddTaskModal onAdd={addTask} onClose={() => setShowModal(false)} />
        )}
      </div>
    </div>
  );
}

export default App;
