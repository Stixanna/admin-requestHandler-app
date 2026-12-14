import type { Employee } from '@/types/employee'
import type { ServiceRequest } from '@/types/request'

interface RequestServiceInfoSectionProps {
    request: ServiceRequest
    assignee: Employee | undefined
}

interface InfoItem {
    label: string
    value: string | number
}

function formatDate(date?: string): string {
    return date ? date.split('-').reverse().join('.') : 'Не указан'
}

export function RequestServiceInfoSection({
    request,
    assignee,
}: RequestServiceInfoSectionProps) {
    const infoItems: InfoItem[] = [
        {
            label: 'Номер обращения',
            value: request.number,
        },
        {
            label: 'Исполнитель',
            value: assignee?.fullName ?? 'Не назначен',
        },
        {
            label: 'Подразделение исполнителя',
            value: assignee?.department ?? 'Не указано',
        },
        {
            label: 'Дата создания',
            value: formatDate(request.createdAt),
        },
        {
            label: 'Последнее изменение',
            value: formatDate(request.updatedAt),
        },
    ]

    return (
        <section
            className="profile-section"
            aria-labelledby="request-service-title"
        >
            <h2 id="request-service-title">Служебная информация</h2>

            <dl className="request-edit-grid">
                {infoItems.map((item) => (
                    <div className="info-item" key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}