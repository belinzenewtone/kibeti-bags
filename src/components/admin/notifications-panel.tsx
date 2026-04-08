import { Badge } from "@/components/ui/badge";

type NotificationsPanelProps = {
  items: Array<{
    id: string;
    title: string;
    message: string;
    isRead: boolean;
    createdAt: Date;
  }>;
};

export function NotificationsPanel({ items }: NotificationsPanelProps) {
  return (
    <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      {items.map((item) => (
        <article key={item.id} className="rounded-md border border-[var(--border)] bg-[var(--surface-soft)] p-3">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-medium text-[var(--text-primary)]">{item.title}</h3>
            <Badge variant={item.isRead ? "default" : "accent"}>{item.isRead ? "Read" : "New"}</Badge>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{item.message}</p>
          <p className="mt-2 text-xs text-[var(--text-muted)]">{item.createdAt.toLocaleString()}</p>
        </article>
      ))}
    </div>
  );
}
