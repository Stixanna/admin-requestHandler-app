import { useState } from 'react'

export function usePagination<T>(items: T[], initialPageSize = 25) {
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(initialPageSize)

  const pageCount = Math.max(1, Math.ceil(items.length / pageSize))
  const safePage = Math.min(currentPage, pageCount)

  const visibleItems = items.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  function changePageSize(size: number) {
    setPageSize(size)
    setCurrentPage(1)
  }

  return {
    page: safePage,
    pageSize,
    total: items.length,
    visibleItems,
    onPageChange: setCurrentPage,
    onPageSizeChange: changePageSize,
    resetPage: () => setCurrentPage(1),
  }
}