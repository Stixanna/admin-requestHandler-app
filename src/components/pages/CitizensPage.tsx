import { useMemo, useState } from 'react'
import type { Citizen } from '@/types/citizen'
import { CitizenTable } from '@/components/CitizenTable'
import { CitizenProfilePage } from '@/components/pages/CitizenProfilePage'
import { Pagination } from '@/components/Pagination'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { usePagination } from '@/hooks/usePagination'

interface CitizensPageProps {
    citizenItems: Citizen[]
    onSaveCitizen: (citizen: Citizen) => void
}

export function CitizensPage({
    citizenItems,
    onSaveCitizen,
}: CitizensPageProps) {
    const [search, setSearch] = useState('');
    const [regionFilter, setRegionFilter] = useState('all');
    const [selectedCitizenId, setSelectedCitizenId] = useState<string  | null>(null);

    const debouncedSearch = useDebouncedValue(search, 300);

    const selectedCitizen = citizenItems.find((citizen) => citizen.id === selectedCitizenId) ?? null;

    const regions = useMemo(
        () =>
        [...new Set(citizenItems.map((citizen) => citizen.address.region))].sort(
            (a, b) => a.localeCompare(b, 'ru'),
        ),
        [citizenItems],
    )

    const filteredCitizens = useMemo(() => {
        const normalizedSearch = debouncedSearch.trim().toLocaleLowerCase('ru');

        return citizenItems.filter((citizen) => {
            const fullName = [
                citizen.lastName,
                citizen.firstName,
                citizen.middleName,
            ]
                .filter(Boolean)
                .join(' ')
                .toLocaleLowerCase('ru')

            const matchesSearch =
                normalizedSearch === '' ||
                fullName.includes(normalizedSearch) ||
                citizen.address.city.toLocaleLowerCase('ru').includes(normalizedSearch)

            const matchesRegion = regionFilter === 'all' || citizen.address.region === regionFilter;

            return matchesSearch && matchesRegion
        })
    }, [citizenItems, debouncedSearch, regionFilter])

    const {
        page,
        pageSize,
        total,
        visibleItems: visibleCitizens,
        onPageChange,
        onPageSizeChange,
        resetPage,
    } = usePagination(filteredCitizens);

    // Вывод выбранного гражданина
    if (selectedCitizen) {
        return (
            <CitizenProfilePage
                citizen={selectedCitizen}
                onBack={() => setSelectedCitizenId(null)}
                onSave={onSaveCitizen}
            />
        )
    }

    return (
    <main className="page">
    <header className="page-header">
        <div>
            <h1 className='font-extrabold'>Граждане</h1>
            <p className="subtitle-color page-description">
                Поиск и просмотр карточек граждан
            </p>
        </div>

        <div className="total-count" aria-live="polite">
            Найдено: <strong>{filteredCitizens.length}</strong>
        </div>
    </header>

    <section className="filters" aria-label="Фильтры списка граждан">
        <label className="filter-field">
            <span>Поиск</span>
            <input
                type="search"
                value={search}
                onChange={(event) => {
                    setSearch(event.target.value)
                    resetPage()
                }}
                placeholder="ФИО или город"
            />
        </label>

        <label className="filter-field">
            <span>Регион</span>
            <select
                value={regionFilter}
                onChange={(event) => {
                    setRegionFilter(event.target.value)
                    resetPage()
                }}
            >
                <option value="all">Все регионы</option>
                {regions.map((region) => (
                <option key={region} value={region}>
                    {region}
                </option>
                ))}
            </select>
        </label>
    </section>

    <CitizenTable 
        citizens={visibleCitizens}
        onSelectCitizen={setSelectedCitizenId} />
    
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