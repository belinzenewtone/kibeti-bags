import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type SearchInputProps = {
  name?: string;
  defaultValue?: string;
  placeholder?: string;
};

export function SearchInput({
  name = "search",
  defaultValue,
  placeholder = "Search",
}: SearchInputProps) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
      <Input className="pl-9" name={name} defaultValue={defaultValue} placeholder={placeholder} />
    </div>
  );
}
