const API_URL = "http://127.0.0.1:8000"; // Django backend

// Helper for authenticated requests
export async function authFetch(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  return fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Token ${token}` : "",
      ...options.headers,
    },
  });
}

export default API_URL;
