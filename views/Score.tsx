"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

function parsePlayersFromUrl(searchParams: URLSearchParams): string[] {
  const raw = searchParams.get("players");
  if (!raw) return [];
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as unknown;
    return Array.isArray(parsed)
      ? (parsed as string[]).filter(
        (n) => typeof n === "string" && n.trim() !== ""
      )
      : [];
  } catch {
    return [];
  }
}

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-foreground focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-300 dark:border-zinc-600 dark:bg-zinc-800 dark:focus:border-zinc-500";

/** Hanya menerima angka dan satu tanda minus di depan. */
function onlyNumericAndMinus(raw: string): string {
  if (raw === "" || raw === "-") return raw;
  const hasMinus = raw.startsWith("-");
  const rest = hasMinus ? raw.slice(1) : raw;
  const digitsOnly = rest.replace(/\D/g, "");
  return hasMinus ? `-${digitsOnly}` : digitsOnly;
}

export default function ScoreView() {
  const searchParams = useSearchParams();
  const names = useMemo(() => parsePlayersFromUrl(searchParams), [searchParams]);

  const [valueRows, setValueRows] = useState<string[][]>(() =>
    names.length > 0 ? [[...names.map(() => "")]] : []
  );

  const setCell = (rowIndex: number, colIndex: number, value: string) => {
    setValueRows((prev) =>
      prev.map((row, i) =>
        i === rowIndex
          ? row.map((v, j) => (j === colIndex ? value : v))
          : row
      )
    );
  };

  const addRow = () => {
    if (names.length === 0) return;
    setValueRows((prev) => [...prev, [...names.map(() => "")]]);
  };

  if (names.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 p-6">
        <h1 className="text-xl font-semibold text-foreground">Score</h1>
        <p className="text-center text-sm text-zinc-500">
          Tambah nama player di Home lalu klik Buka Game.
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-6 p-6">
      <h1 className="text-center text-xl font-semibold text-foreground">Score</h1>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-700">
        <table className="w-full min-w-[240px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
              {names.map((nama, i) => (
                <th key={i} className="p-2 font-medium text-foreground">
                  {nama || `Player ${i + 1}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {valueRows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-zinc-100 dark:border-zinc-700"
              >
                {row.map((nilai, colIndex) => (
                  <td key={colIndex} className="p-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      value={nilai}
                      onChange={(e) =>
                        setCell(
                          rowIndex,
                          colIndex,
                          onlyNumericAndMinus(e.target.value)
                        )
                      }
                      placeholder="0"
                      className={inputClass}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-zinc-200 bg-zinc-100 font-medium dark:border-zinc-700 dark:bg-zinc-800">
              {names.map((_, colIndex) => {
                const totalKolom = valueRows.reduce(
                  (acc, row) => acc + (Number(row[colIndex]) || 0),
                  0
                );
                return (
                  <td key={colIndex} className={`p-2 text-foreground text-center ${totalKolom < 0 ? "text-red-500" : ""}`}>
                    {totalKolom}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
      <button
        type="button"
        onClick={addRow}
        className="rounded-xl bg-zinc-200 py-2.5 text-sm font-medium text-foreground dark:bg-zinc-700"
      >
        + Tambah score
      </button>
    </div>
  );
}
