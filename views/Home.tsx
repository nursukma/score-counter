"use client";

import Link from "next/link";
import { useState } from "react";

export default function HomeView() {
  const [playerNames, setPlayerNames] = useState<string[]>([""]);

  const updateName = (index: number, value: string) => {
    setPlayerNames((prev) =>
      prev.map((n, i) => (i === index ? value : n))
    );
  };

  const addPlayer = () => setPlayerNames((prev) => [...prev, ""]);

  const removePlayer = (index: number) => {
    if (playerNames.length <= 1) return;
    setPlayerNames((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex w-full flex-col gap-6 p-6">
      <h1 className="text-center text-2xl font-semibold text-foreground">
        Score Counter
      </h1>

      <section className="flex flex-col gap-3">
        <span className="text-sm font-medium text-foreground">Nama Player</span>
        {playerNames.map((name, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => updateName(index, e.target.value)}
              placeholder={`Player ${index + 1}`}
              className="flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-foreground placeholder:text-zinc-400 focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:ring-zinc-600"
            />
            <button
              type="button"
              onClick={() => removePlayer(index)}
              disabled={playerNames.length <= 1}
              className="rounded-xl border border-zinc-300 px-3 py-2.5 text-sm font-medium text-foreground opacity-80 transition-opacity hover:opacity-100 disabled:opacity-40 dark:border-zinc-600"
              aria-label="Hapus player"
            >
              Hapus
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addPlayer}
          className="rounded-xl bg-zinc-200 py-2.5 text-sm font-medium text-foreground dark:bg-zinc-700"
        >
          + Tambah Player
        </button>
      </section>

      <nav className="mt-2 flex flex-col gap-2">
        <Link
          href={playerNames.length === 0 || !playerNames?.[0] ? "#" : `/views/score?players=${encodeURIComponent(JSON.stringify(playerNames.filter((n) => n.trim() !== "")))}`}
          className="rounded-xl bg-zinc-200 px-4 py-3 text-center text-sm font-medium text-foreground dark:bg-zinc-700"
        >
          Buka Game
        </Link>
      </nav>
    </div>
  );
}
