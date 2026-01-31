import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Task } from "../types/types";

export default function TaskEditModal({
  task,
  onClose,
  onSaved,
}: {
  task: Task | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState("");
  const [track, setTrack] = useState("");

  useEffect(() => {
    setName(task?.name || "");
    setTrack(task?.track || "");
  }, [task]);

  if (!task) return null;

  async function save() {
    await api.updateTask(task!.id, {
      name: name.trim() || undefined,
      track: track.trim() || undefined,
    });
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-md card-soft p-5">
        <div className="flex items-center justify-between">
          <div className="text-lg font-extrabold text-pinky-700">Editar atividade</div>
          <button onClick={onClose} className="rounded-full p-1 bg-pinky-50 text-slate-500 hover:bg-pinky-100">
            ✕
          </button>
        </div>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="text-sm text-slate-500">Nome</label>
            <input
              className="mt-2 w-full rounded-2xl border border-pinky-100 bg-pinky-50 px-4 py-3 outline-none focus:border-pinky-300 transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm text-slate-500">Trilha</label>
            <input
              className="mt-2 w-full rounded-2xl border border-pinky-100 bg-pinky-50 px-4 py-3 outline-none focus:border-pinky-300 transition"
              value={track}
              onChange={(e) => setTrack(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 font-bold text-slate-700 hover:bg-slate-50">
            Cancelar
          </button>
          <button onClick={save} className="rounded-xl btn-soft btn-primary px-4 py-2 font-bold text-white">
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}