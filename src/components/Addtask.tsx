import React, { useState } from "react";

interface AddTaskProps {
  onAdd: (name: string, track: string) => void;
}

export default function AddTask({ onAdd }: AddTaskProps) {
  const [taskName, setTaskName] = useState("");
  const [track, setTrack] = useState("ti");

  const handleAdd = () => {
    const trimmedName = taskName.trim();
    if (!trimmedName) {
      return;
    }

    onAdd(trimmedName, track);
    setTaskName("");
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Digite o nome da atividade"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        className="border rounded-lg px-3 py-2 flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <select
        value={track}
        onChange={(e) => setTrack(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="ti">TI</option>
        <option value="concurso">Concurso</option>
      </select>
      <button
        onClick={handleAdd}
        className="bg-indigo-500 hover:bg-indigo-600 px-4 rounded-lg"
      >
        Adicionar
      </button>
    </div>
  );
}
