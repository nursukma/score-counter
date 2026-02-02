import Link from "next/link";

export default function ViewNotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6">
      <p className="text-foreground">View tidak ditemukan.</p>
      <Link
        href="/views/home"
        className="rounded-xl bg-zinc-200 px-4 py-2 text-sm font-medium dark:bg-zinc-700"
      >
        Ke Home
      </Link>
    </div>
  );
}
