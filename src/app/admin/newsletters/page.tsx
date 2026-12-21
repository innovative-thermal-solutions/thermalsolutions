"use client";

import React, { useState } from "react";
import { Mail, Send, Plus, Trash2, CheckCircle2 } from "lucide-react";

interface Subscriber {
  id: string;
  email: string;
  name: string;
  addedAt: string;
}

export default function AdminNewslettersPage() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const addSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;
    setSubscribers((prev) => [
      {
        id: String(Date.now()),
        email: newEmail.trim(),
        name: newName.trim() || "Subscriber",
        addedAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setNewEmail("");
    setNewName("");
  };

  const removeSubscriber = (id: string) => {
    setSubscribers((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSendDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    if (subscribers.length === 0) {
      setStatusMessage("Add at least one subscriber before sending.");
      return;
    }
    try {
      const res = await fetch("/api/admin/newsletters/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          content: body,
          recipients: subscribers.map((s) => s.email),
        }),
      });
      const data = await res.json();
      setStatusMessage(data.message || data.error || "Request completed.");
    } catch {
      setStatusMessage("Failed to reach newsletter API.");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Mail className="w-6 h-6 text-[#01747A]" />
          Newsletters &amp; Subscribers
        </h1>
        <p className="text-sm text-neutral-400 mt-1">
          Manage CASL-consented subscribers and compose product updates or trade show newsletters.
        </p>
      </div>

      {statusMessage && (
        <div className="flex items-start gap-2.5 p-4 rounded-lg bg-emerald-950/50 border border-emerald-700/50 text-emerald-200 text-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compose Newsletter */}
        <form
          onSubmit={handleSendDraft}
          className="p-6 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4"
        >
          <h2 className="text-lg font-semibold text-white">Compose Newsletter</h2>
          <div>
            <label htmlFor="nl-subject" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
              Subject Line
            </label>
            <input
              id="nl-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Q1 2027 Engineering Update — ITS Cooling"
              className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-sm text-white focus:outline-none focus:border-[#01747A]"
            />
          </div>
          <div>
            <label htmlFor="nl-body" className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
              Message Body
            </label>
            <textarea
              id="nl-body"
              rows={8}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your newsletter announcement here..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-700 text-sm text-white focus:outline-none focus:border-[#01747A]"
            />
          </div>
          <p className="text-xs text-neutral-500">
            Every outbound email must include sender identification and a one-click unsubscribe link (CASL compliance).
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#01747A] hover:bg-[#015f64] text-white text-sm font-medium transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Prepare Newsletter</span>
          </button>
        </form>

        {/* Subscribers List */}
        <div className="p-6 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4">
          <h2 className="text-lg font-semibold text-white">
            Subscribers ({subscribers.length})
          </h2>
          <form onSubmit={addSubscriber} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name"
              className="flex-1 px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-700 text-sm text-white focus:outline-none focus:border-[#01747A]"
            />
            <input
              type="email"
              required
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="email@company.com"
              className="flex-1 px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-700 text-sm text-white focus:outline-none focus:border-[#01747A]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#01747A] hover:bg-[#015f64] text-white text-sm font-medium transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>

          {subscribers.length === 0 ? (
            <p className="text-xs text-neutral-500 py-8 text-center">
              No subscribers added yet. Add opted-in contacts above.
            </p>
          ) : (
            <ul className="divide-y divide-neutral-800">
              {subscribers.map((sub) => (
                <li key={sub.id} className="py-2.5 flex items-center justify-between text-sm">
                  <div>
                    <p className="text-white font-medium">{sub.name}</p>
                    <p className="text-xs text-neutral-400">
                      {sub.email} · {sub.addedAt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSubscriber(sub.id)}
                    aria-label={`Remove ${sub.email}`}
                    className="p-1.5 text-neutral-500 hover:text-red-400 transition cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
