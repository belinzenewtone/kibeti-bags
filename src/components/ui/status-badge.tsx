import { Badge } from "@/components/ui/badge";

type StatusTone = "neutral" | "success" | "warning" | "danger" | "accent";

type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
};

export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  const variant =
    tone === "success"
      ? "success"
      : tone === "warning"
        ? "warning"
        : tone === "danger"
          ? "danger"
          : tone === "accent"
            ? "accent"
            : "default";

  return <Badge variant={variant}>{label}</Badge>;
}
