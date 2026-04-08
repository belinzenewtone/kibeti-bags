import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 md:px-6">
      <PageHeader title="Contact" description="Reach out for product inquiries and delivery support." />
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-secondary)]">
        <p>Phone/WhatsApp: +254 700 000 000</p>
        <p>Email: hello@kibetibags.com</p>
        <p>Location: Nairobi, Kenya</p>
      </div>
    </section>
  );
}
