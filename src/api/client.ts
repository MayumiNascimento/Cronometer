
import axios, { AxiosRequestConfig } from "axios";

const API_URL = process.env.REACT_APP_API_URL;

async function request<T>(path: string, options?: AxiosRequestConfig): Promise<T> {
  try {
    const response = await axios({
      url: `${API_URL}${path}`,
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    // 204 no-content
    if (response.status === 204) return undefined as T;
    return response.data as T;
  } catch (error) {
    let message = "Erro desconhecido";
    if (axios.isAxiosError(error)) {
      if (error.response) {
        message = error.response.data?.error || JSON.stringify(error.response.data) || `HTTP ${error.response.status}`;
      } else if (error.request) {
        message = "Sem resposta do servidor";
      } else {
        message = error.message;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }
    throw new Error(message);
  }
}


export const api = {
  // tasks
  listTasks: (track?: string) =>
    request<any[]>(`/tasks${track ? `?track=${encodeURIComponent(track)}` : ""}`),

  createTask: (payload: { name: string; track: string }) =>
    request<{ id: number; name: string; track: string }>(`/tasks`, {
      method: "POST",
      data: payload,
    }),

  updateTask: (id: number, payload: { name?: string; track?: string }) =>
    request<void>(`/tasks/${id}`, {
      method: "PUT",
      data: payload,
    }),

  deleteTask: (id: number) =>
    request<void>(`/tasks/${id}`, { method: "DELETE" }),

  // sessions
  listSessions: () =>
    request<any[]>(`/sessions`),

  createSession: (payload: { task_id: number; time: number; taskName?: string; date: string }) =>
    request<{ id: number }>(`/sessions`, {
      method: "POST",
      data: payload,
    }),

  totalTime: () =>
    request<{ totalTime: number }>(`/sessions/total-time`),

  streak: () =>
    request<{ streak: number }>(`/sessions/streak`),
};