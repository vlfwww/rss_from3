interface PaginationProps {
  page: number;
  totalCount: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalCount, onChange }: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      <span>Page {page}</span>
      <button type="button" disabled={page * 10 >= totalCount} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}
