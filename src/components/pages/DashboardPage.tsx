import { useMemo } from 'react'
import type { ServiceRequest } from '@/types/request'

interface DashboardPageProps {
    requests: ServiceRequest[]
}

interface DashboardMetrics {
    total: number
    new: number
    inProgress: number
    waiting: number
    resolved: number
    rejected: number
    overdue: number
    lowPriority: number
    normalPriority: number
    highPriority: number
    urgentPriority: number
}

interface ChartSegment {
    label: string
    value: number
    color: string
}

const chartColors = [
    '#6678e8',
    '#31a77a',
    '#e9a23b',
    '#38a8c7',
    '#d97070',
    '#9b6bd3',
    '#db7d46',
    '#5e9fb7',
]

function getTodayISODate(): string {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

function CategoryBreakdown({
    title,
    description,
    segments,
    total,
}: {
    title: string
    description: string
    segments: ChartSegment[]
    total: number
}) {
    return (
        <section className="chart-card profile-section" aria-label={title}>
        <header className="chart-header">
            <div>
            <h2>{title}</h2>
            <p>{description}</p>
            </div>
        </header>

        {segments.length === 0 || total === 0 ? (
            <p className="category-breakdown-empty">
            Пока нет данных по категориям
            </p>
        ) : (
            <div className="category-breakdown">
            {segments.map((segment) => {
                const percentage = (segment.value / total) * 100
                const roundedPercentage = Math.round(percentage)

                return (
                <div className="category-row" key={segment.label}>
                    <div className="category-row-header">
                    <span className="category-row-label">{segment.label}</span>
                    <span className="category-row-value">
                        {roundedPercentage}%
                    </span>
                    </div>

                    <div
                    className="category-progress-track"
                    role="progressbar"
                    aria-label={segment.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={roundedPercentage}
                    aria-valuetext={`${segment.value} заявок, ${roundedPercentage}%`}
                    >
                    <div
                        className="category-progress-fill"
                        style={{
                        width: `${percentage}%`,
                        backgroundColor: segment.color,
                        }}
                    />
                    </div>
                </div>
                )
            })}
            </div>
        )}
        </section>
    )
}

export function DashboardPage({ requests }: DashboardPageProps) {
    const todayISO = getTodayISODate()

    const metrics = useMemo(
        () =>
            // Проходим по массиву один раз и считаем все статусы реквестов 
        requests.reduce<DashboardMetrics>(
            (acc, request) => {
                acc.total += 1

                if (request.status === 'new') acc.new += 1
                if (request.status === 'in_progress') acc.inProgress += 1
                if (request.status === 'resolved') acc.resolved += 1
                if (request.status === 'rejected') acc.rejected += 1

                if (
                    request.dueAt &&
                    request.dueAt < todayISO &&
                    request.status !== 'resolved' &&
                    request.status !== 'rejected'
                ) {
                    acc.overdue += 1
                }

                if (request.priority === 'low') acc.lowPriority += 1
                if (request.priority === 'normal') acc.normalPriority += 1
                if (request.priority === 'high') acc.highPriority += 1
                if (request.priority === 'urgent') acc.urgentPriority += 1

                return acc
            },
            {
                total: 0,
                new: 0,
                inProgress: 0,
                waiting: 0,
                resolved: 0,
                rejected: 0,
                overdue: 0,
                lowPriority: 0,
                normalPriority: 0,
                highPriority: 0,
                urgentPriority: 0,
            },
        ),
        [requests, todayISO],
    )

    const metricsText = [
        { label: 'Всего обращений', value: metrics.total },
        { label: 'В работе', value: metrics.inProgress },
        { label: 'Решено в срок', value: metrics.resolved },
        { label: 'Просрочено', value: metrics.overdue },
    ]

    // Отдельно группируем заявки по их категории.
    const categorySegments = useMemo(() => {
        const categoryCounts = new Map<string, number>()

        requests.forEach((request) => {
            const category = request.category.trim() || 'Без категории'
            categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1)
        })

        return [...categoryCounts.entries()]
            .sort((a, b) => b[1] - a[1])
            .map(([label, value], index) => ({
                label,
                value,
                color: chartColors[index % chartColors.length],
            }))
    }, [requests])

    return (
    <main className="page dashboard-page">
        <header className="page-header">
            <div>
                <h1 className='font-extrabold'>Добрый день, [User1]</h1>
                <p className="subtitle-color page-description">Вот что происходит с обращениями сегодня.</p>
            </div>
        </header>

        <section className="metric-grid" aria-label="Основные показатели">
            {metricsText.map((metric) => (
                <article className="metric-card" key={metric.label}>
                    <div className='metric-string'>
                        <h2 className='subtitle-color'>{metric.label}</h2>
                    </div>
                    <div className='metric-string'>
                        <p>{metric.value}</p>
                    </div>
                </article>
            ))}
        </section>

        <div className="dashboard-charts">
            <CategoryBreakdown
                title="По категориям"
                description="Распределение по категориям"
                segments={categorySegments}
                total={metrics.total}
            />
        </div>
    </main>
    )
}