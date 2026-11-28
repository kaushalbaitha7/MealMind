
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8081";

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = localStorage.getItem("mealmind_token");

  const headers: Record<string, string> = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const responseText = await response.text();

  let data: any = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    data = { message: responseText };
  }

  if (!response.ok) {
    throw new Error(
      data.message || data.error || `Request failed: ${response.status}`,
    );
  }

  return data as T;
}

export async function checkBackend() {
  try {
    const data = await apiRequest<{
      status: string;
      message: string;
    }>("/api/health");

    console.log("Backend connected:", data);
    return data;
  } catch (error) {
    console.error("Backend connection failed:", error);
    return null;
  }
}
