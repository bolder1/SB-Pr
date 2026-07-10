"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Board = {
  size: number;
  secs: number;
  hue: number;
  sat: number;
  light: number;
  oddLight: number;
  oddIndex: number;
};

const HUES = [18, 210, 262, 158, 340, 42];
const PRAISE = [
  "Sharp.",
  "That eye though.",
  "Pixel-perfect.",
  "Reviewer energy.",
  "Nothing gets past you.",
  "Crisp.",
];

function makeBoard(round: number): Board {
  const size = Math.min(3 + Math.floor((round - 1) / 2), 7);
  const delta = Math.max(18 - round * 1.4, 3.5);
  const secs = Math.max(6 - round * 0.25, 2.6);
  const hue = HUES[Math.floor(Math.random() * HUES.length)];
  const sat = 55 + Math.random() * 20;
  const light = 28 + Math.random() * 30;
  const oddLight = light + (Math.random() > 0.5 ? delta : -delta);
  const oddIndex = Math.floor(Math.random() * size * size);
  return { size, secs, hue, sat, light, oddLight, oddIndex };
}

export function DesignersEye() {
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [msg, setMsg] = useState("Click the tile that doesn't belong.");
  const [alive, setAlive] = useState(true);
  const [board, setBoard] = useState<Board>(() => makeBoard(1));
  const [timeLeft, setTimeLeft] = useState(6);
  const [shake, setShake] = useState<number | null>(null);

  const scoreRef = useRef(0);
  const roundRef = useRef(1);
  const aliveRef = useRef(true);

  const gameOver = useCallback((text: string) => {
    aliveRef.current = false;
    setAlive(false);
    setBest((b) => Math.max(b, scoreRef.current));
    setMsg(`${text} Final score: ${scoreRef.current} — round ${roundRef.current}.`);
  }, []);

  useEffect(() => {
    if (!alive) return;
    setTimeLeft(board.secs);
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        const nt = Math.round((t - 0.1) * 10) / 10;
        if (nt <= 0) {
          window.clearInterval(id);
          gameOver("Time. Even the best eyes blink.");
          return 0;
        }
        return nt;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [board, alive, gameOver]);

  const pick = (index: number, isOdd: boolean) => {
    if (!aliveRef.current) return;
    if (isOdd) {
      const newScore = scoreRef.current + roundRef.current * 10;
      const newRound = roundRef.current + 1;
      scoreRef.current = newScore;
      roundRef.current = newRound;
      setScore(newScore);
      setRound(newRound);
      setStreak((s) => s + 1);
      setMsg(PRAISE[Math.floor(Math.random() * PRAISE.length)]);
      setBoard(makeBoard(newRound));
    } else {
      setShake(index);
      window.setTimeout(() => setShake(null), 320);
      gameOver("Wrong tile. Happens to senior designers too. Occasionally.");
    }
  };

  const restart = () => {
    scoreRef.current = 0;
    roundRef.current = 1;
    aliveRef.current = true;
    setScore(0);
    setStreak(0);
    setRound(1);
    setAlive(true);
    setMsg("Click the tile that doesn't belong.");
    setBoard(makeBoard(1));
  };

  const hud = [
    { label: "Round", value: round, hot: true },
    { label: "Score", value: score, hot: false },
    { label: "Streak", value: streak, hot: false },
    { label: "Best", value: best, hot: false },
  ];

  return (
    <div>
      <div className="mx-auto grid max-w-[540px] grid-cols-4 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
        {hud.map((h) => (
          <div key={h.label} className="bg-raised p-4 text-center">
            <b
              className={cn(
                "block font-display text-[25px] font-bold",
                h.hot && "text-accent",
              )}
            >
              {h.value}
            </b>
            <span className="font-display text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              {h.label}
            </span>
          </div>
        ))}
      </div>

      <div
        role="grid"
        aria-label="Find the odd tile"
        className="mx-auto mt-8 aspect-square w-[min(430px,84vw)]"
        style={{
          display: "grid",
          gap: "8px",
          gridTemplateColumns: `repeat(${board.size}, 1fr)`,
        }}
      >
        {Array.from({ length: board.size * board.size }).map((_, i) => {
          const isOdd = i === board.oddIndex;
          const l = isOdd ? board.oddLight : board.light;
          return (
            <button
              key={`${round}-${i}`}
              type="button"
              aria-label={isOdd ? "odd tile" : "tile"}
              onClick={() => pick(i, isOdd)}
              disabled={!alive}
              className={cn(
                "rounded-[10px] border border-white/5 transition-transform duration-150 ease-signature hover:scale-[0.96]",
                shake === i && "animate-[shake_0.3s]",
                !alive && "opacity-35",
              )}
              style={{ background: `hsl(${board.hue} ${board.sat}% ${l}%)` }}
            />
          );
        })}
      </div>

      <div className="mx-auto mt-6 h-1 w-[min(430px,84vw)] overflow-hidden rounded bg-hairline">
        <span
          className="block h-full rounded bg-accent transition-[width] duration-100 ease-linear"
          style={{ width: `${Math.max((timeLeft / board.secs) * 100, 0)}%` }}
        />
      </div>

      <p className="mt-7 min-h-[32px] font-serif text-[21px] italic">{msg}</p>

      <div className="mt-6 flex justify-center gap-3.5">
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center rounded-full bg-accent px-7 py-3.5 font-display text-sm font-semibold text-bg transition duration-200 ease-signature active:scale-[0.97]"
        >
          Restart
        </button>
      </div>

      <p className="mt-10 text-[13px] text-ink-faint">
        Best score lives for this visit only — like all good design feedback,
        it&apos;s ephemeral.
      </p>
    </div>
  );
}
