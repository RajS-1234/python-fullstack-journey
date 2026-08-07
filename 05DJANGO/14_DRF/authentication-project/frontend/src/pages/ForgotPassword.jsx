import { useState } from "react";
import { ensureCsrfToken } from "../services/api";
import api from "../services/api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ensureCsrfToken();
      const response = await api.post("/forgot-password/", { email });
      setMessage(response.data.message);
    } catch (error) {
      setMessage(error.response?.data?.error || "Request failed");
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded-xl border p-6 shadow">
      <h2 className="text-2xl font-bold">Forgot Password</h2>
      <p className="mt-2 text-sm text-slate-600">
        This is a dummy implementation for learning purposes.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
        <input
          className="border p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="rounded bg-slate-900 px-4 py-2 text-white">
          Send reset instructions
        </button>
      </form>
      {message && <p className="mt-4 text-sm">{message}</p>}
    </div>
  );
}
