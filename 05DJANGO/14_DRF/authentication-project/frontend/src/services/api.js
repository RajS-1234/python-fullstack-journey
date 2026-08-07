import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true,
  xsrfCookieName: "csrftoken",
  xsrfHeaderName: "X-CSRFToken",
});

api.defaults.headers.post["Content-Type"] = "application/json";

export const getCookie = (name) => {
  const cookieValue = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));

  return cookieValue ? decodeURIComponent(cookieValue.split("=")[1]) : null;
};

export const ensureCsrfToken = async () => {
  // First request to /csrf/ tells Django to set the csrftoken cookie.
  try {
    await api.get("/csrf/");
    await new Promise((resolve) => setTimeout(resolve, 100));
  } catch (error) {
    console.warn("CSRF endpoint failed", error);
  }

  return getCookie("csrftoken");
};

api.interceptors.request.use((config) => {
  const token = getCookie("csrftoken");

  if (
    token &&
    ["post", "put", "patch", "delete"].includes(config.method?.toLowerCase())
  ) {
    config.headers["X-CSRFToken"] = token;
  }

  return config;
});

export default api;
