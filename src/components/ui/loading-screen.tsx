type LoadingScreenProps = {
  label?: string;
};

export function LoadingScreen({ label = "Loading" }: LoadingScreenProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-4">
      <div className="w-full max-w-md space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--accent)] border-r-transparent" />
          <p className="text-sm text-[var(--text-secondary)]">{label}</p>
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-[var(--surface-soft)]" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-[var(--surface-soft)]" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-[var(--surface-soft)]" />
        </div>
      </div>
    </main>
  );
}
