"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method:  "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body:    JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          ...form,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="bg-[#0a1a0a] border border-[#4ade80]/20 rounded-lg p-6 max-w-lg">
        <p className="text-[#4ade80] text-sm font-semibold mb-1">Message sent!</p>
        <p className="text-[#9ca3af] text-xs">
          Thanks for reaching out — I&apos;ll reply soon.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs font-mono text-[#6b7280] hover:text-white transition-colors"
        >
          Send another →
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full bg-[#0f0f0f] border border-[#1e1e1e] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#2d2d2d] focus:outline-none focus:border-[#4ade80]/40 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {(["name", "email"] as const).map((field) => (
          <div key={field}>
            <label className="block text-[10px] font-mono text-[#6b7280] mb-2 tracking-wider uppercase">
              {field}
            </label>
            <input
              type={field === "email" ? "email" : "text"}
              name={field}
              required
              value={form[field]}
              onChange={handleChange}
              placeholder={field === "email" ? "you@example.com" : "Your name"}
              className={fieldClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-[10px] font-mono text-[#6b7280] mb-2 tracking-wider uppercase">
          Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="What's on your mind?"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-[#4ade80] text-black text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#22c55e] transition-colors disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Send message →"}
        </button>
        {status === "error" && (
          <p className="text-red-400 text-xs">
            Failed.{" "}
            <a href="mailto:sohaibdk786@gmail.com" className="underline hover:text-red-300">
              Email me directly.
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
