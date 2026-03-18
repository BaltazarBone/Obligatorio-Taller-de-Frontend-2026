const BASE_URL = "";

const getHeaders = (token) => {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
};

const api = {
  // Auth
  register: (data) =>
    fetch(`${BASE_URL}/api/auth/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  login: (data) =>
    fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  // Locals
  getLocals: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined))
    ).toString();
    return fetch(`${BASE_URL}/api/locals${query ? "?" + query : ""}`)
      .then((r) => r.json());
  },

  getLocal: (id) =>
    fetch(`${BASE_URL}/api/locals/${id}`).then((r) => r.json()),

  createLocal: (data, token) =>
    fetch(`${BASE_URL}/api/locals`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  reviewLocal: (id, data, token) =>
    fetch(`${BASE_URL}/api/locals/${id}/reviews`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  // Dishes
  getDishes: (params = {}) => {
    const query = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined))
    ).toString();
    return fetch(`${BASE_URL}/api/dishes${query ? "?" + query : ""}`)
      .then((r) => r.json());
  },

  getDish: (id) =>
    fetch(`${BASE_URL}/api/dishes/${id}`).then((r) => r.json()),

  createDish: (data, token) =>
    fetch(`${BASE_URL}/api/dishes`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  reviewDish: (id, data, token) =>
    fetch(`${BASE_URL}/api/dishes/${id}/reviews`, {
      method: "POST",
      headers: getHeaders(token),
      body: JSON.stringify(data),
    }).then((r) => r.json()),

  // Users
  getUser: (id) =>
    fetch(`${BASE_URL}/api/users/${id}`).then((r) => r.json()),
};

export default api;
