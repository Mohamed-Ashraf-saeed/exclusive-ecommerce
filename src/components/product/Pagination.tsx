type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};
export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (totalPages < 2) return null;
  return (
    <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 px-10 text-[20px]">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="hover:bg-primary rounded-2xl border-2 px-5 py-2 hover:text-white disabled:pointer-events-none disabled:opacity-40"
      >
        Previous
      </button>
      {/* -------------------------------------------------------------------  */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={p === page ? "text-primary" : ""}
        >
          {p}
        </button>
      ))}
      {/* ----------------------------------------------------------------------------------  */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="hover:bg-primary rounded-2xl border-2 px-5 py-2 hover:text-white disabled:pointer-events-none disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}
