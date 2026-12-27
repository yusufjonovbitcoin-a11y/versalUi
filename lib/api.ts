const TOKEN_KEY = "admin_token";

export function getApiUrl() {
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function resolveImageUrl(image: string) {
  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }
  if (image.startsWith("/uploads/")) {
    return `${getApiUrl()}${image}`;
  }
  return image;
}

async function parseResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message =
      typeof body.error === "string"
        ? body.error
        : body.message ?? `HTTP ${res.status}`;
    throw new Error(message);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const headers = new Headers(init?.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init?.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(`${getApiUrl()}${path}`, { ...init, headers });
  return parseResponse<T>(res);
}

export async function login(email: string, password: string) {
  const data = await apiFetch<{ token: string; email: string }>("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  setToken(data.token);
  return data;
}

export async function fetchPublicVacancies() {
  return apiFetch<import("./vacancies").Vacancy[]>("/api/vacancies");
}

export async function fetchAdminVacancies() {
  return apiFetch<import("./vacancies").Vacancy[]>("/api/admin/vacancies");
}

export async function fetchAdminVacancy(id: string) {
  return apiFetch<import("./vacancies").Vacancy>(`/api/admin/vacancies/${id}`);
}

export async function createVacancy(data: import("./vacancies").VacancyInput) {
  return apiFetch<import("./vacancies").Vacancy>("/api/admin/vacancies", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateVacancy(id: string, data: import("./vacancies").VacancyInput) {
  return apiFetch<import("./vacancies").Vacancy>(`/api/admin/vacancies/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteVacancy(id: string) {
  return apiFetch<void>(`/api/admin/vacancies/${id}`, { method: "DELETE" });
}

export async function toggleVacancyPublished(id: string, published: boolean) {
  return apiFetch<import("./vacancies").Vacancy>(`/api/admin/vacancies/${id}/published`, {
    method: "PATCH",
    body: JSON.stringify({ published }),
  });
}

export async function uploadImage(file: File) {
  const form = new FormData();
  form.append("file", file);
  return apiFetch<{ url: string }>("/api/admin/upload", {
    method: "POST",
    body: form,
  });
}
