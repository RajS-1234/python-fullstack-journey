import api, { ensureCsrfToken } from "./api";

export const loginUser = async (payload) => {
  await ensureCsrfToken();
  return api.post("/login/", payload);
};

export const registerUser = async (payload) => {
  await ensureCsrfToken();
  return api.post("/register/", payload);
};

export const logoutUser = async () => {
  await ensureCsrfToken();
  return api.post("/logout/");
};
