import { useMemo, useState, type Dispatch, type SetStateAction } from 'react'
import type { Citizen } from '@/types/citizen'
import type { RequestStatus, ServiceRequest } from '@/types/request'
import { RequestProfilePage } from '@/components/pages/RequestProfilePage'
import { Pagination } from '@/components/Pagination'
import { RequestTable } from '@/components/RequestTable'
import { REQUEST_STATUS_LABELS } from '@/constants/request'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { usePagination } from '@/hooks/usePagination'
import type { Employee } from '@/types/employee'

type StatusFilter = 'all' | RequestStatus
type RequestData = ServiceRequest[] | null
type EmployeeData = Employee[] | null

interface RequestsPageProps {
    employeesItems: EmployeeData
    citizenItems: Citizen[]
    onSaveCitizen: (citizen: Citizen) => void
    requestItems: RequestData
    setRequestItems: Dispatch<SetStateAction<RequestData>>
}

export function RequestsPage({
    employeesItems,
    citizenItems, 
    onSaveCitizen,
    requestItems,
    setRequestItems,
}: RequestsPageProps) {
    const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

    const debouncedSearch = useDebouncedValue(search, 300);

    const citizenNames = useMemo(() => {
        return new Map(
            citizenItems.map((citizen) => [
            citizen.id,
            [citizen.lastName, citizen.firstName, citizen.middleName]
                .filter(Boolean)
                .join(' '),
            ]),
        )
    }, [citizenItems])

    const filteredRequests = useMemo(() => {
        if(!requestItems)
            return []
        
        const normalizedSearch = debouncedSearch.trim().toLocaleLowerCase('ru');

        return requestItems.filter((request) => {
            const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
            const citizenName = citizenNames.get(request.citizenId) ?? '';

            const searchText = [
                request.number,
                request.subject,
                request.category,
                citizenName,
            ]
                .join(' ')
                .toLocaleLowerCase('ru');

            return (
                matchesStatus &&
                (normalizedSearch === '' || searchText.includes(normalizedSearch))
            )
        })
    }, [requestItems, citizenNames, debouncedSearch, statusFilter]);

    const {
        page,
        pageSize,
        total,
        visibleItems: visibleRequests,
        onPageChange,
        onPageSizeChange,
        resetPage,
    } = usePagination(filteredRequests);

    const selectedRequest = requestItems?.find((request) => request.id === selectedRequestId) ?? null;

    function updateRequest(
        requestId: string,
        updates: Partial<ServiceRequest>,
    ) {
        const today = new Date()
        const updatedAt = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0'),
        ].join('-')

        setRequestItems((currentRequests) => {
            if (currentRequests === null) {
                return null
            }

            return currentRequests.map((request) =>
                request.id === requestId
                    ? { ...request, ...updates, updatedAt }
                    : request,
            )
        })
    }

    // Вывод выбранного обращения
    if (selectedRequest) {
        return (
        <RequestProfilePage
            employeesItems={employeesItems}
            request={selectedRequest}
            onBack={() => setSelectedRequestId(null)}
            onUpdate={(updates) => updateRequest(selectedRequest.id, updates)}
            citizenItems={citizenItems}
            onSaveCitizen={onSaveCitizen}
        />
        )
    }

    return (
    <main className="page">
    <header className="page-header">
        <div>
            <h1 className='font-extrabold'>Обращения</h1>
            <p className="subtitle-color page-description">
                Поиск и просмотр заявок граждан
            </p>
        </div>

        <div className="total-count" aria-live="polite">
            Найдено: <strong>{filteredRequests.length}</strong>
        </div>
    </header>

    <section className="filters" aria-label="Фильтры заявок">
        <label className="filter-field">
            <span>Поиск</span>
            <input
                type="search"
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value)
                    resetPage()
                }}
                placeholder="Номер, тема или гражданин"
            />
        </label>

        <label className="filter-field">
            <span>Статус</span>
            <select
                value={statusFilter}
                onChange={(event) =>{
                    setStatusFilter(event.target.value as StatusFilter)
                    resetPage()
                }
                }
            >
                <option value="all">Все статусы</option>
                {Object.entries(REQUEST_STATUS_LABELS ).map(([value, label]) => (
                <option key={value} value={value}>
                    {label}
                </option>
                ))}
            </select>
        </label>
    </section>

    <RequestTable
        requests={visibleRequests}
        citizenItems={citizenItems}
        employeesItems={employeesItems}
        onSelectRequest={setSelectedRequestId} />
    
    <Pagination
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
    />

    </main>
    )
}