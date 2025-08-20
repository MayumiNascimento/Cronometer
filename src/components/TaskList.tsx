import React from "react";
import { Task, Session } from "../types/types"; // podemos criar um types.ts
import { formatTime } from "../utils/utils";

interface TaskListProps {
  tasks: Task[];
  dailySessions: Session[];
  currentTask: Task | null;
  seconds: number;
  onStart: (task: Task) => void;
  onStop: () => void;
}

export default function TaskList ({
  tasks,
  dailySessions,
  currentTask,
  seconds,
  onStart,
  onStop,
}: TaskListProps) {

return (
  <ul className="mb-6 space-y-2">
    {tasks.map((task) => {
      const dayTime = dailySessions
        .filter((s) => s.task_id === task.id)
        .reduce((sum, s) => sum + s.time, 0);

      return (
        <li
          key={task.id}
          className="flex justify-between items-center p-4 bg-gray-50 shadow rounded-lg"
        >
          <span>
            {task.name} — <strong>{formatTime(dayTime)}</strong>
          </span>
          {currentTask?.id === task.id ? (
            <button
              onClick={onStop}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg"
            >
              ⏹ Parar ({formatTime(seconds)})
            </button>
          ) : (
            <button
              onClick={() => onStart(task)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-lg"
            >
              ▶️ Iniciar
            </button>
          )}
        </li>
      );
    })}
  </ul>
);

}