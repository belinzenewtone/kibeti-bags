type PaginationProps = {
  page: number;
  hasNext: boolean;
  basePath: string;
};

export function Pagination({ page, hasNext, basePath }: PaginationProps) {
  return (
    <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
      <span>Page {page}</span>
      <div className="flex gap-4">
        {page > 1 ? (
          <a href={`${basePath}?page=${page - 1}`} className="hover:text-[var(--text-primary)]">
            Previous
          </a>
        ) : (
          <span className="opacity-50">Previous</span>
        )}
        {hasNext ? (
          <a href={`${basePath}?page=${page + 1}`} className="hover:text-[var(--text-primary)]">
            Next
          </a>
        ) : (
          <span className="opacity-50">Next</span>
        )}
      </div>
    </div>
  );
}
