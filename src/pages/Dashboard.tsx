import React, { useState, useEffect } from "react";
import axios from "axios";
import Tabs from "../components/Tabs";
import TaskList from "../components/TaskList";
import PieChartComponent from "../components/PieChartComponent";
import Timer from "../components/Timer";
import { Task, Session } from "../types/types";
import AddTask from "../components/Addtask";

const API_URL = process.env.REACT_APP_API_URL;

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [tab, setTab] = useState<"today" | "history">("today");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  const todayDate = new Date().toISOString().split("T")[0];

  // ------------------- Load tasks -------------------
  const loadTasks = async () => {
    const res = await axios.get(`${API_URL}/tasks`);
    setTasks(res.data);
  };

  // ------------------- Load sessions -------------------
  const loadSessions = async () => {
    const res = await axios.get(`${API_URL}/sessions`);
    setSessions(res.data);
  };

  useEffect(() => {
    loadTasks();
    loadSessions();
  }, []);

  // ------------------- Add task -------------------
  const addTask = async (name: string) => {
    const res = await axios.post(`${API_URL}/tasks`, { name });
    setTasks([...tasks, res.data]);
  };

  // ------------------- Start / Resume task -------------------
  const startTask = (task: Task) => {
    if (!currentTask) {
      setCurrentTask(task);
      setSeconds(0);
    }
    setIsActive(true);
    setIsPaused(false);
  };

  // ------------------- Pause task -------------------
  const pauseTask = () => {
    setIsActive(false);
    setIsPaused(true);
  };

  // ------------------- Stop and save task -------------------
  const stopTask = async () => {
    if (!currentTask) return;

    try {
      await axios.post(`${API_URL}/sessions`, {
        task_id: currentTask.id,
        time: seconds,
        date: todayDate,
      });

      setCurrentTask(null);
      setSeconds(0);
      setIsActive(false);
      setIsPaused(false);
      loadSessions();
    } catch (err) {
      console.error("Erro ao salvar sessão:", err);
    }
  };

  // ------------------- Filtrar sessões -------------------
  const dailySessions = sessions.filter((s) => s.date === todayDate);
  const dailyData = dailySessions.reduce((acc, session) => {
    const existing = acc.find((a) => a.name === session.taskName);
    if (existing) existing.value += session.time;
    else acc.push({ name: session.taskName, value: session.time });
    return acc;
  }, [] as { name: string; value: number }[]);

  const historySessions = sessions.filter((s) => s.date === selectedDate);
  const historyData = historySessions.reduce((acc, session) => {
    const existing = acc.find((a) => a.name === session.taskName);
    if (existing) existing.value += session.time;
    else acc.push({ name: session.taskName, value: session.time });
    return acc;
  }, [] as { name: string; value: number }[]);

  // ------------------- JSX -------------------
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600">
          📊 Cronograma de Atividades
        </h1>

        <Tabs tab={tab} setTab={setTab} />

        {/* ------------------- Aba Hoje ------------------- */}
        {tab === "today" && (
          <>
            <AddTask onAdd={addTask} />

            {currentTask && (
              <>
                <Timer
                  isActive={isActive}
                  isPaused={isPaused}
                  initialSeconds={seconds}
                  onTick={(s) => setSeconds(s)}
                />

                <div className="flex gap-2 mb-4 justify-center">
                  {isActive && (
                    <button onClick={pauseTask} className="bg-yellow-400 px-4 py-2 rounded">
                      Pausar
                    </button>
                  )}
                  {isPaused && (
                    <button onClick={() => startTask(currentTask)} className="bg-green-500 px-4 py-2 rounded text-white">
                      Retomar
                    </button>
                  )}
                  <button onClick={stopTask} className="bg-red-500 px-4 py-2 rounded text-white">
                    Parar e salvar
                  </button>
                </div>
              </>
            )}

            <TaskList
              tasks={tasks}
              dailySessions={dailySessions}
              currentTask={currentTask}
              seconds={seconds}
              onStart={startTask}
              onStop={stopTask}
            />

            <PieChartComponent data={dailyData} />
          </>
        )}

        {/* ------------------- Aba Histórico ------------------- */}
        {tab === "history" && (
          <>
            <div className="mb-4 flex justify-center items-center gap-2">
              <label className="font-semibold">Selecionar data:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="border rounded px-2 py-1"
              />
            </div>

            <PieChartComponent data={historyData} />
          </>
        )}
      </div>
    </div>
  );
}
