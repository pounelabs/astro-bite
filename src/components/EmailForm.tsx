"use client";

import { useState, FormEvent } from "react";

type EmailFormProps = {
  buttonText?: string;
  className?: string;
};

export default function EmailForm({
  buttonText = "JOIN FOR FREE",
  className = "",
}: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error" | "duplicate"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage(data.message || "Welcome aboard, astronaut!");
        setEmail("");
      } else if (res.status === 409) {
        setStatus("duplicate");
        setMessage(data.message || "You're already on the crew!");
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Try again!");
      }
    } catch {
      setStatus("error");
      setMessage("Houston, we have a problem. Try again!");
    }
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 bg-surface-container-lowest border-4 border-ink px-4 py-3 font-body text-base placeholder:text-ink/40 focus:outline-none focus:border-secondary focus:shadow-[0_0_0_2px_#0091FF] transition-all"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="font-heading font-bold uppercase tracking-wide border-4 border-ink px-6 py-3 bg-gradient-to-b from-primary to-primary-dim text-ink shadow-[4px_4px_0_0_#000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "LAUNCHING..." : buttonText}
        </button>
      </form>

      {status !== "idle" && status !== "loading" && (
        <p
          className={`mt-3 font-body text-sm font-semibold ${
            status === "success"
              ? "text-green-700"
              : status === "duplicate"
                ? "text-secondary"
                : "text-tertiary"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
