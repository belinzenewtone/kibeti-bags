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
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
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
  );
}
