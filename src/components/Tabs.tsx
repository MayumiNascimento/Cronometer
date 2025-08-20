import React from "react";

interface TabsProps {
  tab: "today" | "history";
  setTab: (tab: "today" | "history") => void;
}

export default function Tabs({ tab, setTab }: TabsProps) {

    return (
  <div className="flex justify-center mb-6 gap-4">
    <button
      className={`px-4 py-2 rounded-lg ${
        tab === "today" ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-700"
      }`}
      onClick={() => setTab("today")}
    >
      Hoje
    </button>
    <button
      className={`px-4 py-2 rounded-lg ${
        tab === "history" ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-700"
      }`}
      onClick={() => setTab("history")}
    >
      Histórico
    </button>
  </div>
);

}
