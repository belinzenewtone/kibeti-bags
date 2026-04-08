import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type ReservationTableProps = {
  rows: Array<{
    id: string;
    orderNumber: string;
    customerName: string;
    status: string;
    reservedUntil: Date;
  }>;
};

export function ReservationTable({ rows }: ReservationTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Expires</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.orderNumber}</TableCell>
              <TableCell>{row.customerName}</TableCell>
              <TableCell>
                <Badge>{row.status}</Badge>
              </TableCell>
              <TableCell>{row.reservedUntil.toLocaleString()}</TableCell>
              <TableCell>
                <Link href={`/admin/reservations/${row.id}`} className="text-[var(--accent)] hover:underline">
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
