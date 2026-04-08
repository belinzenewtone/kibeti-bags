import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center gap-4 px-4">
      <h1 className="font-serif text-4xl text-[var(--text-primary)]">Page not found</h1>
      <p className="text-[var(--text-secondary)]">The page you requested does not exist.</p>
      <Link href="/" className="text-[var(--accent)] hover:underline">
        Return home
      </Link>
    </main>
  );
}
