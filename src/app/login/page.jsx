"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const VALID_USERNAME = "cabido";
const VALID_PASSWORD = "password123";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (username !== VALID_USERNAME) {
      setError("Invalid username.");
      return;
    }
    if (password !== VALID_PASSWORD) {
      setError("Invalid password.");
      return;
    }
    setError("");
    router.push("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-300 via-fuchsia-200 to-pink-400 px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-pink-400 p-8">
        <h1 className="text-3xl font-bold text-center text-fuchsia-600 mb-2">
          Welcome to My Updated Website!💖
        </h1>
        <p className="text-center text-pink-500 mb-6 text-sm">
          Please sign in to continue
        </p>

        <div className="mb-4">
          <label className="block text-fuchsia-700 font-medium mb-1">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className="w-full px-4 py-2 rounded-lg border border-pink-400 bg-pink-100 text-fuchsia-900 placeholder-pink-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-fuchsia-700 font-medium mb-1">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full px-4 py-2 rounded-lg border border-pink-400 bg-pink-100 text-fuchsia-900 placeholder-pink-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
        </div>

        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
            className="accent-fuchsia-600 w-4 h-4 mr-2"
          />
          <label htmlFor="showPassword" className="text-fuchsia-700 text-sm cursor-pointer">
            Show Password
          </label>
        </div>

        {error && (
          <p className="text-pink-800 bg-pink-200 border border-pink-400 rounded-lg px-3 py-2 text-sm mb-4">
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold py-2 rounded-lg transition-colors shadow-md"
        >
          Login
        </button>

        <p className="text-center text-pink-600 text-xs mt-6">
          Hint: username <b>cabido</b> · password <b>password123</b>
        </p>
      </div>
    </div>
  );
}