import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="About Kibeti Bags" description="A side business built around curated thrift fashion." />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-secondary)]">
        <p>
          Kibeti Bags curates premium second-hand handbags with a fashion-first eye. Each listing is selected as a distinct piece,
          not warehouse stock.
        </p>
      </div>
    </section>
  );
}
