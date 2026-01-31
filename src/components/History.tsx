import { useMemo, useState } from "react";
import PieChartComponent from "./PieChartComponent";
import { formatTime } from "../utils/utils";
import { Session, Task } from "../types/types";

export default function History({
  tasks,
  sessions,
}: {
  tasks: Task[];
  sessions: Session[];
  onRefresh: () => Promise<void>;
}) {
  const [filterTrack, setFilterTrack] = useState("");
  const [range, setRange] = useState<'all' | 'week' | 'day'>('all');
  function todayLocal() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  const [rangeDate, setRangeDate] = useState<string>(() => todayLocal());

  const tracks = useMemo(() => {
    const set = new Set(tasks.map((t) => t.track));
    return Array.from(set).sort();
  }, [tasks]);

  const taskById = useMemo(() => {
    const map = new Map<number, Task>();
    tasks.forEach((t) => map.set(t.id, t));
    return map;
  }, [tasks]);

  const filteredSessions = useMemo(() => {
    if (!filterTrack) return sessions;
    return sessions.filter((s) => taskById.get(s.task_id)?.track === filterTrack);
  }, [sessions, filterTrack, taskById]);

  const rangeFilteredSessions = useMemo(() => {
    if (range === 'all') return filteredSessions;
    const refDate = new Date(rangeDate);
    if (Number.isNaN(refDate.getTime())) return filteredSessions;
    if (range === 'day') {
      return filteredSessions.filter((s) => s.date === rangeDate);
    }
    // week - Monday..Sunday
    const d = new Date(refDate);
    const diff = (d.getDay() + 6) % 7;
    const monday = new Date(d);
    monday.setDate(d.getDate() - diff);
    monday.setHours(0,0,0,0);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23,59,59,999);
    return filteredSessions.filter((s) => {
      const sd = new Date(s.date + 'T00:00:00');
      return sd >= monday && sd <= sunday;
    });
  }, [filteredSessions, range, rangeDate]);

  // total por tarefa
  const totals = useMemo(() => {
    const map = new Map<string, number>();
    for (const s of rangeFilteredSessions) {
      const name = s.taskName || taskById.get(s.task_id)?.name || "Sem nome";
      map.set(name, (map.get(name) || 0) + (s.time || 0));
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [rangeFilteredSessions, taskById]);

  const pieChartData = useMemo(
    () => totals.map(([name, value]) => ({ name, value })),
    [totals]
  );

  return (
    <div className="card-soft p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-slate-500">Filtro por trilha</div>
          <select
            className="mt-2 rounded-full border border-pinky-100 bg-pinky-50 px-4 py-2 text-sm font-semibold text-pinky-700 outline-none"
            value={filterTrack}
            onChange={(e) => setFilterTrack(e.target.value)}
          >
            <option value="">Todas</option>
            {tracks.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <div className="mt-3">
            <div className="text-sm text-slate-500">Período</div>
            <div className="mt-2 flex items-center gap-2">
              <select
                className="rounded-full btn-soft px-4 py-2 text-sm font-semibold text-pinky-700 outline-none"
                value={range}
                onChange={(e) => setRange(e.target.value as any)}
              >
                <option value="all">Total</option>
                <option value="week">Semanal</option>
                <option value="day">Diário</option>
              </select>

              {range !== 'all' && (
                <input
                  type="date"
                  className="rounded-2xl border border-pinky-100 bg-pinky-50 px-3 py-2 text-sm outline-none"
                  value={rangeDate}
                  onChange={(e) => setRangeDate(e.target.value)}
                />
              )}
            </div>
          </div>
        </div>

        <div className="rounded-full border border-pinky-200 bg-pinky-50 px-4 py-2 text-sm font-extrabold text-pinky-700">
          Sessões: {rangeFilteredSessions.length}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <div className="mb-2 text-lg font-extrabold text-pinky-700">Gráfico (Histórico)</div>
          {totals.length === 0 ? (
            <div className="text-sm text-slate-500">Sem dados para este filtro.</div>
          ) : (
            <PieChartComponent data={pieChartData} />
          )}
        </div>

        <div>
          <div className="mb-2 text-lg font-extrabold text-pinky-700">Sessões</div>
          <div className="grid gap-2">
            {rangeFilteredSessions.slice(0, 40).map((s) => (
              <div key={s.id} className="rounded-xl border border-pinky-100 bg-pinky-50 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="font-semibold">{s.taskName}</div>
                  <div className="text-sm font-black text-pinky-700">{formatTime(s.time)}</div>
                </div>
                <div className="mt-1 text-xs text-slate-500">{formatDate(s.date)}</div>
              </div>
            ))}
          </div>
          {rangeFilteredSessions.length > 40 ? (
            <div className="mt-2 text-xs text-slate-500">Mostrando as 40 mais recentes.</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
// Formata data "YYYY-MM-DD" para "DD/MM/YYYY" ultima alteração
function formatDate(dateStr: string) {
  // Parse YYYY-MM-DD as local date to avoid timezone shift when using new Date(string)
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    const [y, m, d] = parts.map((p) => parseInt(p, 10));
    if (!Number.isNaN(y) && !Number.isNaN(m) && !Number.isNaN(d)) {
      const dt = new Date(y, m - 1, d); // local date
      return dt.toLocaleDateString("pt-BR");
    }
  }

  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("pt-BR");
}