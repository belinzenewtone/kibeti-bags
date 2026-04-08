"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center gap-4 px-4">
      <h1 className="font-serif text-3xl text-[var(--text-primary)]">Something went wrong</h1>
      <p className="text-[var(--text-secondary)]">Please retry or refresh this page.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm text-[var(--white-soft)]"
      >
        Retry
      </button>
    </main>
  );
}
