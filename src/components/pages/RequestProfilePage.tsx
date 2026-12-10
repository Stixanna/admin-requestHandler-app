import { useEffect, useState } from 'react'
import { CitizenProfilePage } from '@/components/pages/CitizenProfilePage'
import type { Citizen } from '@/types/citizen'
import type { RequestPriority, RequestStatus, ServiceRequest } from '@/types/request'
import type { Employee } from '@/types/employee'

type RequestSection = 'requestData' | 'serviceInfo'
type EmployeeData = Employee[] | null

interface RequestProfilePageProps {
    employeesItems: EmployeeData
    citizenItems: Citizen[]
    onSaveCitizen: (citizen: Citizen) => void
    request: ServiceRequest
    onBack: () => void
    onUpdate: (updates: Partial<ServiceRequest>) => void
}

const statusLabels: Record<RequestStatus, string> = {
    new: 'Новая',
    in_progress: 'В работе',
    resolved: 'Решена',
    rejected: 'Отклонена',
}

function formatDate(date?: string): string {
    return date ? date.split('-').reverse().join('.') : 'Не указан'
}

export function RequestProfilePage({
    request,
    onBack,
    onUpdate,
    citizenItems, 
    employeesItems,
    onSaveCitizen,
}: RequestProfilePageProps) {
    const [selectedCitizenId, setSelectedCitizenId] = useState<string | null>(null)
    const [activeSection, setActiveSection] = useState<RequestSection>('requestData')
    const [draft, setDraft] = useState(request)

    const selectedCitizen = citizenItems.find(
        (item) => item.id === selectedCitizenId,
    ) ?? null
    
    useEffect(() => {
        setDraft(request)
    }, [request])

    const hasChanges = JSON.stringify(draft) !== JSON.stringify(request)

    const citizen = citizenItems.find((item) => item.id === request.citizenId)
    const assignee = employeesItems?.find(
        (employee) => employee.id === draft.assigneeEmployeeId,
    )

    function updateDraft(updates: Partial<ServiceRequest>) {
        setDraft((current) => ({
            ...current,
            ...updates,
        }))
    }

    function handleSave() {
        const { id, ...updates } = draft
        onUpdate(updates)
    }

    function handleCancel() {
        setDraft(request)
    }

    // Вывод выбранного внутри карточки автора обращения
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
    <button className="back-button" type="button" onClick={onBack}>
        ← Назад к списку заявок
    </button>

    <header className="profile-header">
        <div>
            <h1>{request.subject}</h1>
            <p className="profile-id">
                ID: {request.number}
            </p>
        </div>
    </header>

    <nav className="profile-tabs" aria-label="Разделы карточки обращения">
        <button
            className={`profile-tab ${
                activeSection === 'requestData' ? 'profile-tab--active' : ''
            }`}
            type="button"
            aria-current={activeSection === 'requestData' ? 'page' : undefined}
            onClick={() => setActiveSection('requestData')}
            >
            Данные обращения
        </button>

        <button
            className={`profile-tab ${
                activeSection === 'serviceInfo' ? 'profile-tab--active' : ''
            }`}
            type="button"
            aria-current={activeSection === 'serviceInfo' ? 'page' : undefined}
            onClick={() => setActiveSection('serviceInfo')}
            >
            Служебная информация
        </button>
    </nav>

    <div className="request-profile-layout">
        {activeSection === 'requestData' && (
        <section className="profile-section">

            <div className="request-edit-grid">
                <label className="filter-field">
                    <span>Тема</span>
                    <input
                        type="text"
                        value={draft.subject}
                        onChange={(event) => updateDraft({ subject: event.target.value })}
                    />
                </label>

                <label className="filter-field">
                    <span>Категория</span>
                    <input
                        type="text"
                        value={draft.category}
                        onChange={(event) => updateDraft({ category: event.target.value })}
                    />
                </label>

                <label className="filter-field">
                    <span>Статус</span>
                    <select
                        value={draft.status}
                        onChange={(event) => updateDraft({ status: event.target.value as RequestStatus })}
                    >
                        {Object.entries(statusLabels).map(([value, label]) => (
                            <option key={value} value={value}>
                            {label}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="filter-field">
                    <span>Приоритет</span>
                    <select
                        value={draft.priority}
                        onChange={(event) => updateDraft({ priority: event.target.value as RequestPriority })}
                    >
                        <option value="low">Низкий</option>
                        <option value="normal">Обычный</option>
                        <option value="high">Высокий</option>
                        <option value="urgent">Срочный</option>
                    </select>
                </label>

                <label className="filter-field">
                    <span>Срок исполнения</span>
                    <input
                        type="date"
                        value={draft.dueAt ?? ''}
                        onChange={(event) => updateDraft({ dueAt: event.target.value || undefined })}
                    />
                </label>

                <label className="filter-field">
                    <span>Исполнитель</span>
                    <select
                        value={draft.assigneeEmployeeId ?? ''}
                        onChange={(event) => updateDraft({ assigneeEmployeeId: event.target.value || undefined})}
                    >
                        <option value="">Не назначен</option>
                        {employeesItems
                            ?.filter((employee) => employee.status === 'active')
                            .map((employee) => (
                            <option key={employee.id} value={employee.id}>
                                {employee.fullName} — {employee.department}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <label className="filter-field request-description-field">
                <span>Описание обращения</span>
                <textarea
                    rows={6}
                    value={draft.description}
                    onChange={(event) => updateDraft({ description: event.target.value })}
                />
            </label>
        </section>
        )}

        {activeSection === 'serviceInfo' && (
        <>
            <section
                className="profile-section"
                aria-labelledby="request-citizen-title"
            >
            <h2 id="request-citizen-title">Заявитель</h2>

            {citizen ? (
                <button
                    className="request-citizen-link"
                    type="button"
                    onClick={() => setSelectedCitizenId(citizen.id)}
                >
                {[citizen.lastName, citizen.firstName, citizen.middleName]
                    .filter(Boolean)
                    .join(' ')}
                </button>
            ) : (
                <p className="section-empty">Гражданин не найден.</p>
            )}
            </section>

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
        </>
        )}
        <div className="profile-actions">
            <button
                className="secondary-button"
                type="button"
                onClick={handleCancel}
                disabled={!hasChanges}
            >
                Отменить изменения
            </button>
            <button
                className="primary-button"
                type="button"
                disabled={!hasChanges}
                onClick={handleSave}
            >
                Сохранить изменения
            </button>
        </div>
    </div>
    </main>
    )
}