const API_URL = import.meta.env.VITE_API_URL || "/api";

async function request(path, { token, ...options } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Tidak dapat terhubung ke server. Periksa koneksi internet, lalu coba lagi.",
      );
    }
    throw error;
  }
  const data = await response.json();
  if (!response.ok)
    throw new Error(data.error || "Permintaan gagal. Silakan coba lagi.");
  return data;
}

export const api = {
  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
  register: (details) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(details),
    }),
  me: (token) => request("/auth/me", { token }),
  dashboard: (token) => request("/dashboard", { token }),
  devices: (token) => request("/devices", { token }),
  customers: (token) => request("/customers", { token }),
  pickups: (token) => request("/pickups", { token }),
  createPickup: (token, payload) =>
    request("/pickups", {
      token,
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updatePickup: (token, id, payload) =>
    request(`/pickups/${id}`, {
      token,
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  withdraw: (token, payload) =>
    request("/balance/withdraw", {
      token,
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
