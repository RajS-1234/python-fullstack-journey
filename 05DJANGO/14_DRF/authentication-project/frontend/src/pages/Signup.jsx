import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { ensureCsrfToken } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const csrfToken = await ensureCsrfToken();
      console.log("CSRF token captured:", csrfToken);

      const response = await api.post("/register/", form, {
        headers: {
          "X-CSRFToken": csrfToken,
        },
      });

      setMessage(response.data.message);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded-xl border p-6 shadow">
      <h2 className="text-2xl font-bold">Signup</h2>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="border p-2"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="rounded bg-slate-900 px-4 py-2 text-white">
          Create account
        </button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
  );
}
