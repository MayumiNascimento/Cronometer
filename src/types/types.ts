// Tipo para uma tarefa
export interface Task {
  id: number;
  name: string;
  track: string;
}

// Tipo para uma sessão de estudo
export interface Session {
  id: number;
  task_id: number;
  taskName: string;
  time: number; 
  date: string; // formato "YYYY-MM-DD"
}

export interface SessionListProps {
  sessions: Session[];
  activeTab: "hoje" | "historico";
}
