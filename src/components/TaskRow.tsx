import {  useState } from "react";
import { api } from "../api/client";
import { Session, Task } from "../types/types";
import { formatTime } from "../utils/utils";
import Timer from "./Timer";

export default function TaskRow({
  task,
  todaySessions,
  onEdit,
  onRefresh,
}: {
  task: Task;
  todaySessions: Session[];
  onEdit: () => void;
  onRefresh: () => Promise<void>;
}) {
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(0); // seconds in current run
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function todayLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  async function stopAndSave() {
    setRunning(false);
    setPaused(false);

    const secondsToSave = Math.max(1, seconds);
    setSeconds(0);

    const date = todayLocal(); // yyyy-mm-dd local date

    await api.createSession({
      task_id: task.id,
      time: secondsToSave,
      taskName: task.name,
      date,
    });

    await onRefresh();
  }

  async function remove() {
    setShowDeleteConfirm(true);
  }

  async function confirmDelete() {
    setShowDeleteConfirm(false);
    await api.deleteTask(task.id);
    await onRefresh();
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 card-soft p-4">
      <div className="min-w-[220px]">
        <div className="font-semibold">
          {task.name} <span className="text-slate-500">—</span>{" "}
          <span className="badge-soft">{task.track}</span>
        </div>
        <div className="mt-1 flex items-center gap-2">
        <Timer
          isActive={running}
          isPaused={paused}
          initialSeconds={seconds}
          onTick={(s) => setSeconds(s)}
        />
        </div>
      </div>

      <div className="flex gap-2 items-center">


        {/* Initial state: show Iniciar, Editar, Excluir */}
        {!running ? (
          <>
            <button
              onClick={() => { setRunning(true); setPaused(false); }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 font-bold text-white hover:bg-emerald-500"
            >
              ▶ Iniciar
            </button>

            <button
              onClick={onEdit}
              className="rounded-xl btn-soft border border-pinky-200 bg-white px-4 py-2 text-sm font-bold text-pinky-700"
            >
              Editar
            </button>

            <button
              onClick={remove}
              className="rounded-xl btn-soft border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-600"
            >
              Excluir
            </button>
          </>
        ) : (
          /* After started: show Pause/Retomar and Salvar only */
          <>
            {paused ? (
              <button
                onClick={() => setPaused(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 font-bold text-white hover:bg-amber-500"
              >
                ▷ Retomar
              </button>
            ) : (
              <button
                onClick={() => setPaused(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 font-bold text-white hover:bg-yellow-500"
              >
                ⏸ Pausar
              </button>
            )}

            <button
              onClick={stopAndSave}
              className="inline-flex items-center gap-2 rounded-xl bg-rose-400 px-4 py-2 font-bold text-white hover:bg-rose-500"
            >
              ■ Salvar
            </button>
          </>
        )}
      </div>
      {showDeleteConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-full max-w-sm card-soft p-6">
            <p className="mb-4 font-semibold">Excluir esta atividade?</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 font-bold text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-lg bg-rose-500 px-4 py-2 font-bold text-white hover:bg-rose-600"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}