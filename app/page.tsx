"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input) return;

    setLoading(true);

    const res = await fetch("/api/dify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: input,
      }),
    });

    const data = await res.json();

    setAnswer(data.answer);
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-black text-white">
      <h1 className="text-3xl">人間生成モデル Playground</h1>

      <textarea
        className="w-[600px] h-[150px] p-4 bg-black border border-white"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="いまの思考の癖を教えて"
      />

      <button
        onClick={sendMessage}
        className="px-6 py-2 border border-blue-400"
      >
        送信
      </button>

      {loading && <p>生成中...</p>}

      {answer && (
        <div className="w-[600px] whitespace-pre-wrap border border-white p-4">
          {answer}
        </div>
      )}
    </main>
  );
}
