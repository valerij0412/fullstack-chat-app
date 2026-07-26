"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiClient } from "../../lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const response = await apiClient.post("/auth/login", { email, password });
      localStorage.setItem("access_token", response.data.access_token);
      router.push("/");
    } catch (err: any) {
      setError(err.response?.data?.message || "Невірний email або пароль");
    }
  };

  return (
    <main style={{ padding: "2rem", maxWidth: "400px", margin: "0 auto" }}>
      <h1>Вхід</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "1rem",
        }}
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "0.5rem" }}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "0.5rem" }}
          required
        />
        {error && <div style={{ color: "red" }}>{error}</div>}
        <button type="submit" style={{ padding: "0.5rem", cursor: "pointer" }}>
          Увійти
        </button>
      </form>
      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => router.push("/register")}
          style={{
            background: "none",
            border: "none",
            color: "blue",
            cursor: "pointer",
            textDecoration: "underline",
            padding: 0,
          }}
        >
          Немає акаунта? Зареєструватися
        </button>
      </div>
    </main>
  );
}
