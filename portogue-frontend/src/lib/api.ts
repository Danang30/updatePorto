export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3111/api";

export type Project = {
  id: number;
  title: string;
  slug: string;
  description: string;
  image_url: string | null;
  demo_url: string | null;
  github_url: string | null;
  tech_stack: string[];
  status: "draft" | "published";
  is_featured: number | boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type ProfileData = {
  id?: number;
  name: string;
  headline: string;
  summary: string;
  email: string;
  phone?: string | null;
  location?: string | null;
  avatar_url?: string | null;
  cv_url?: string | null;
  github_url?: string | null;
  linkedin_url?: string | null;
  instagram_url?: string | null;
};

export type MessageData = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "archived";
  created_at: string;
};

export type DashboardStats = {
  totalProjects: number;
  publishedProjects: number;
  totalMessages: number;
  unreadMessages: number;
  recentMessages: MessageData[];
  recentProjects: Pick<Project, "id" | "title" | "status" | "updated_at">[];
};

function getToken() {
  return localStorage.getItem("token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let data: unknown = null;
  const contentType = response.headers.get("content-type");
  if (contentType?.includes("application/json")) {
    data = await response.json();
  }

  if (!response.ok) {
    const message = typeof data === "object" && data !== null && "message" in data
      ? String((data as { message?: string }).message)
      : "Permintaan gagal diproses.";
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  login: (payload: { user: string; password: string }) =>
    request<{ token: string; user: { id: number; username: string; name: string; role: string } }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getPublicProjects: () => request<{ projects: Project[] }>("/projects/public"),
  getAdminProjects: () => request<{ projects: Project[] }>("/projects/admin"),
  createProject: (payload: Partial<Project>) => request<{ project: Project; message: string }>("/projects/admin", {
    method: "POST",
    body: JSON.stringify(payload),
  }),
  updateProject: (id: number, payload: Partial<Project>) => request<{ project: Project; message: string }>(`/projects/admin/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  }),
  deleteProject: (id: number) => request<{ message: string }>(`/projects/admin/${id}`, { method: "DELETE" }),
  getProfile: () => request<{ profile: ProfileData | null }>("/profile"),
  updateProfile: (payload: ProfileData) => request<{ profile: ProfileData; message: string }>("/profile/admin", {
    method: "PUT",
    body: JSON.stringify(payload),
  }),
  sendMessage: (payload: { name: string; email: string; subject?: string; message: string }) =>
    request<{ message: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getMessages: () => request<{ messages: MessageData[] }>("/contact/admin"),
  markMessage: (id: number, status: MessageData["status"]) => request<{ data: MessageData; message: string }>(`/contact/admin/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  }),
  deleteMessage: (id: number) => request<{ message: string }>(`/contact/admin/${id}`, { method: "DELETE" }),
  getDashboardStats: () => request<DashboardStats>("/dashboard/stats"),
};
