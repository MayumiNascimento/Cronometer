import { useMemo, useState } from "react";
import { api } from "../api/client";
import { Session, Task } from "../types/types";
import TaskRow from "./TaskRow";
import TaskEditModal from "./TaskEditModal";

export default function Today({
  tasks,
  todaySessions,
  onRefresh,
}: {
  tasks: Task[];
  todaySessions: Session[];
  onRefresh: () => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [track, setTrack] = useState("");

  const [filterTrack, setFilterTrack] = useState("");
  const [editing, setEditing] = useState<Task | null>(null);

  const tracks = useMemo(() => {
    const set = new Set(tasks.map((t) => t.track));
    return Array.from(set).sort();
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (!filterTrack) return tasks;
    return tasks.filter((t) => t.track === filterTrack);
  }, [tasks, filterTrack]);

  async function addTask() {
    if (!name.trim() || !track.trim()) return;
    await api.createTask({ name: name.trim(), track: track.trim() });
    setName("");
    setTrack("");
    await onRefresh();
  }

  return (
    <div className="card-soft p-6">
      <div className="grid gap-3 md:grid-cols-[1fr_220px_140px] md:items-end">
        <div>
          <label className="text-sm text-slate-500">Nome da atividade</label>
          <input
            className="mt-2 w-full rounded-2xl border border-pinky-100 bg-pinky-50 px-4 py-3 outline-none focus:border-pinky-300 transition"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Matemática"
          />
        </div>

        <div>
          <label className="text-sm text-slate-500">Trilha</label>
        <select
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-pinky-100 bg-pinky-50 px-4 py-3 outline-none focus:border-pinky-300 transition"
        >
            <option value="0">Escolha uma opção</option>
            <option value="TI">TI</option>
            <option value="Concurso">Concurso Público</option>
        </select>
          {/* <input
            className="mt-2 w-full rounded-2xl border border-pinky-100 bg-pinky-50 px-4 py-3 outline-none focus:border-pinky-300 transition"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            placeholder="Ex: Concurso Público"
          /> */}
        </div>

        <button
          onClick={addTask}
          className="inline-flex items-center gap-2 btn-soft btn-primary px-4 py-3 font-bold text-white"
        >
          + Adicionar
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-sm text-slate-500">Filtro trilha:</span>
        <select
          className="rounded-full btn-soft px-4 py-2 text-sm font-semibold text-pinky-700 outline-none"
          value={filterTrack}
          onChange={(e) => setFilterTrack(e.target.value)}
        >
          <option value="">Todas</option>
          {tracks.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid gap-3">
        {visibleTasks.length === 0 ? (
          <div className="text-sm text-slate-500">Nenhuma atividade ainda.</div>
        ) : (
          visibleTasks.map((t) => (
            <TaskRow
              key={t.id}
              task={t}
              todaySessions={todaySessions}
              onEdit={() => setEditing(t)}
              onRefresh={onRefresh}
            />
          ))
        )}
      </div>

      <TaskEditModal
        task={editing}
        onClose={() => setEditing(null)}
        onSaved={async () => {
          setEditing(null);
          await onRefresh();
        }}
      />
    </div>
  );
}