import Link from "next/link";

export function StorefrontFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--background-secondary)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div>
          <h3 className="font-serif text-xl text-[var(--text-primary)]">Kibeti Bags</h3>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Curated thrift handbags, sourced as one-of-one pieces with straightforward M-Pesa checkout.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link href="/shop" className="hover:text-[var(--text-primary)]">
                All Bags
              </Link>
            </li>
            <li>
              <Link href="/reserve-info" className="hover:text-[var(--text-primary)]">
                Reservation Info
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">Company</h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Link href="/about" className="hover:text-[var(--text-primary)]">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--text-primary)]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/policies" className="hover:text-[var(--text-primary)]">
                Policies
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">Reach Us</h4>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
            <li>WhatsApp: +254 700 000 000</li>
            <li>Instagram: @kibetibags</li>
            <li>Nairobi, Kenya</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
