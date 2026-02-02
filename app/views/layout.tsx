export default function ViewsLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh justify-center bg-zinc-100 dark:bg-zinc-900">
      {children}
    </div>
  );
}
