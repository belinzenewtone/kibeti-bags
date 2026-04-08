import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="mx-auto mt-8 grid w-full max-w-6xl gap-8 px-4 md:mt-12 md:grid-cols-2 md:items-center md:px-6">
      <div className="space-y-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent)]">Curated Thrift Handbags</p>
        <h1 className="font-serif text-4xl leading-tight text-[var(--text-primary)] md:text-6xl">
          Luxury energy. Thrift honesty. One piece at a time.
        </h1>
        <p className="max-w-xl text-[var(--text-secondary)]">
          Shop handpicked bags with direct M-Pesa checkout or reserve your pick instantly with a 50% deposit.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/shop">Shop now</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/reserve-info">How reservations work</Link>
          </Button>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-soft)]">
        <Image
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1400&auto=format&fit=crop"
          alt="Featured thrift handbag"
          width={1400}
          height={1600}
          className="h-[480px] w-full object-cover"
        />
      </div>
    </section>
  );
}
