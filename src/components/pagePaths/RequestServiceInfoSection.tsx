import type { Employee } from '@/types/employee'
import type { ServiceRequest } from '@/types/request'

interface RequestServiceInfoSectionProps {
    request: ServiceRequest
    assignee: Employee | undefined
}

function formatDate(date?: string): string {
    return date ? date.split('-').reverse().join('.') : 'Не указан'
}

export function RequestServiceInfoSection({
    request,
    assignee,
}: RequestServiceInfoSectionProps) {
    return (
        <section
            className="profile-section"
            aria-labelledby="request-service-title"
        >
            <h2 id="request-service-title">Служебная информация</h2>

            <dl className="request-edit-grid">
                <div className="info-item">
                    <dt>Номер обращения</dt>
                    <dd>{request.number}</dd>
                </div>

                <div className="info-item">
                    <dt>Исполнитель</dt>
                    <dd>{assignee?.fullName ?? 'Не назначен'}</dd>
                </div>

                <div className="info-item">
                    <dt>Подразделение исполнителя</dt>
                    <dd>{assignee?.department ?? 'Не указано'}</dd>
                </div>

                <div className="info-item">
                    <dt>Дата создания</dt>
                    <dd>{formatDate(request.createdAt)}</dd>
                </div>

                <div className="info-item">
                    <dt>Последнее изменение</dt>
                    <dd>{formatDate(request.updatedAt)}</dd>
                </div>
            </dl>
        </section>
    )
}