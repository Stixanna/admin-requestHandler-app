interface PaginationProps {
    page: number
    pageSize: number
    total: number
    onPageChange: (page: number) => void
    onPageSizeChange: (pageSize: number) => void
}

export function Pagination({
    page,
    pageSize,
    total,
    onPageChange,
    onPageSizeChange,
}: PaginationProps) {
    const pageCount = Math.max(1, Math.ceil(total / pageSize))
    const firstItem = total === 0 ? 0 : (page - 1) * pageSize + 1
    const lastItem = Math.min(page * pageSize, total)

    return (
    <div className="pagination">
    <span className="pagination-summary" aria-live="polite">
        Показаны {firstItem}–{lastItem} из {total}
    </span>

    <label className="pagination-size">
        <span>Строк на странице</span>
        <select
        value={pageSize}
        onChange={(event) => onPageSizeChange(Number(event.target.value))}
        >
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
        </select>
    </label>

    <nav className="pagination-controls" aria-label="Страницы списка">
        <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Предыдущая страница"
            >
            ←
        </button>

        <span>
            Страница {page} из {pageCount}
        </span>

        <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= pageCount}
            aria-label="Следующая страница"
            >
            →
        </button>
    </nav>
    </div>
    )
}