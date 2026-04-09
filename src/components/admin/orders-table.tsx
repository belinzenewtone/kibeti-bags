import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type OrdersTableProps = {
  rows: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    paymentStatus: string;
    totalAmount: number;
  }>;
};

export function OrdersTable({ rows }: OrdersTableProps) {
  if (rows.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
        No orders yet.
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3 md:hidden">
        {rows.map((row) => (
          <article key={row.id} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-[var(--text-muted)]">{row.orderNumber}</p>
                <h3 className="font-medium text-[var(--text-primary)]">{row.customerName}</h3>
              </div>
              <Badge>{row.paymentStatus}</Badge>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm text-[var(--text-secondary)]">{(row.totalAmount / 100).toLocaleString("en-KE")} KES</p>
              <Link href={`/admin/orders/${row.id}`} className="text-sm text-[var(--accent)] hover:underline">
                View order
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Total (KES)</TableHead>
                <TableHead></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.orderNumber}</TableCell>
                  <TableCell>{row.customerName}</TableCell>
                  <TableCell>
                    <Badge>{row.paymentStatus}</Badge>
                  </TableCell>
                  <TableCell>{(row.totalAmount / 100).toLocaleString("en-KE")}</TableCell>
                  <TableCell>
                    <Link href={`/admin/orders/${row.id}`} className="text-[var(--accent)] hover:underline">
                      View
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
