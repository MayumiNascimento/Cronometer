import { useEffect, useMemo, useState } from "react";
import { api } from "./../api/client";
import { Session, Task } from "../types/types";
import { isSameLocalDay, formatTime } from "../utils/utils";
import Today from "../components/Today";
import History from "../components/History";

type Tab = "today" | "history";

export default function Dashboard2() {
  const [tab, setTab] = useState<Tab>("today");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [totalTime, setTotalTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [error, setError] = useState("");

  async function refresh() {
    try {
      setError("");
      const [t, s, tt, st] = await Promise.all([
        api.listTasks(),
        api.listSessions(),
        api.totalTime(),
        api.streak(),
      ]);
      setTasks(t as Task[]);
      setSessions(s as Session[]);
      setTotalTime(tt.totalTime || 0);
      setStreak(st.streak || 0);
    } catch (e: any) {
      setError(e?.message || "Erro ao carregar dados");
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const todaySessions = useMemo(() => {
    const now = new Date();
    return sessions.filter((s) => {
      const d = new Date(s.date);
      if (Number.isNaN(d.getTime())) return false;
      return isSameLocalDay(d, now);
    });
  }, [sessions]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-pinky-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            
            <div>
              <div className="text-xl font-extrabold tracking-tight text-pinky-700">
                Cronograma de Atividades
              </div>
              <div className="text-xs text-slate-500">organize seus estudos</div>
            </div>
          </div>

          <div className="flex gap-2 rounded-full bg-pinky-50 p-1">
            <button
              className={`btn-soft bg-accent text-pinky-700 font-semibold shadow-sm ${
                tab === "today" ? "btn-soft bg-accent text-pinky-700 font-semibold shadow-sm" : "text-pinky-700 hover:bg-white"
              }`}
              onClick={() => setTab("today")}
            >
              Hoje
            </button>
            <button
              className={`btn-soft bg-accent text-pinky-700 font-semibold shadow-sm ${
                tab === "history" ? "btn-soft bg-accent text-pinky-700 font-semibold shadow-sm" : "text-pinky-700 hover:bg-white"
              }`}
              onClick={() => setTab("history")}
            >
              Histórico
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        <section className="grid gap-4 md:grid-cols-2">
          <StatCard title="Tempo total" value={`${formatTime(Math.round(totalTime))}`} badge="Total" />
          <StatCard title="Streak" value={`${streak} dias`} badge="Consistência" />
        </section>

        {error ? (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="mt-6">
          {tab === "today" ? (
            <Today tasks={tasks} todaySessions={todaySessions} onRefresh={refresh} />
          ) : (
            <History tasks={tasks} sessions={sessions} onRefresh={refresh} />
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, badge }: { title: string; value: string; badge: string }) {
  return (
    <div className="rounded-xl2 card-soft border border-pinky-100 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500">{title}</div>
          <div className="mt-1 text-3xl font-black text-pinky-700">{value}</div>
        </div>
        <span className="rounded-full border border-pinky-200 bg-pinky-50 px-3 py-1 text-xs font-bold text-pinky-700">
          {badge}
        </span>
      </div>
    </div>
  );
}