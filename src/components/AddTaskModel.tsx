import type { TaskStatus } from "../types";
import { useState } from "react";

interface Props {
  onAdd: (title: string, description: string, status: TaskStatus) => void;
  onClose: () => void;
}

export default function AddTaskModal({ onAdd, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescritpion] = useState("");

  const handleAdd = (status: TaskStatus) => {
    if (!title.trim()) return true;
    onAdd(title, description, status);
    setTitle("");
    setDescritpion("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-semibold mb-4">Add new task</h3>
        <div className="space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Task title"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            value={description}
            onChange={(e) => setDescritpion(e.target.value)}
            placeholder="Task description (optional)"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus: ring-blue-500 h-24 resize-none"
          />
          <div className="flex justify-between space-x-2">
            <div className="flex space-x-2">
              <button
                onClick={() => handleAdd("todo")}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                disabled={!title.trim()}
              >
                To Do
              </button>
              <button
                onClick={() => handleAdd("progress")}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                disabled={!title.trim()}
              >
                In Progress
              </button>
              <button
                onClick={() => handleAdd("done")}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
                disabled={!title.trim()}
              >
                Done
              </button>
            </div>
            <button
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
