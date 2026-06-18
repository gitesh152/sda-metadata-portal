const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(payload?.message || "Request failed.");
    error.status = response.status;
    error.payload = payload;
    throw error;
  }

  return payload;
}

function unwrapList(payload, key) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && Array.isArray(payload[key])) {
    return payload[key];
  }

  if (payload && Array.isArray(payload.data)) {
    return payload.data;
  }

  return [];
}

function unwrapItem(payload) {
  if (payload && payload.data && !Array.isArray(payload.data)) {
    return payload.data;
  }

  return payload;
}

export function getDatasets(params = {}) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) searchParams.set(key, value);
  });
  const query = searchParams.toString();
  return request(`/api/datasets${query ? `?${query}` : ""}`).then(
    (payload) => ({
      count:
        typeof payload?.count === "number"
          ? payload.count
          : unwrapList(payload, "datasets").length,
      data: unwrapList(payload, "datasets"),
    }),
  );
}

export function getDataset(id) {
  return request(`/api/datasets/${id}`).then(unwrapItem);
}

export function createDataset(data) {
  return request("/api/datasets", {
    method: "POST",
    body: JSON.stringify(data),
  }).then((payload) => ({
    data: unwrapItem(payload),
  }));
}

export function getSectors() {
  return request("/api/sectors").then((payload) => ({
    data: unwrapList(payload, "sectors"),
  }));
}

export function getDepartments() {
  return request("/api/departments").then((payload) => ({
    data: unwrapList(payload, "departments"),
  }));
}

export { API_BASE };
