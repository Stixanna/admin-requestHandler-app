import { useEffect, useState } from 'react'
import { CitizenProfilePage } from '@/components/pages/CitizenProfilePage'
import type { Citizen } from '@/types/citizen'
import type { ServiceRequest } from '@/types/request'
import type { Employee } from '@/types/employee'
import { RequestDataSection } from '@/components/pagePaths/RequestDataSection'
import { RequestServiceInfoSection } from '@/components/pagePaths/RequestServiceInfoSection'

type RequestSection = 'requestData' | 'serviceInfo'
type EmployeeData = Employee[] | null

type ProfileSection =
    'requestData'
    | 'serviceInfo'

interface RequestProfilePageProps {
    employeesItems: EmployeeData
    citizenItems: Citizen[]
    onSaveCitizen: (citizen: Citizen) => void
    request: ServiceRequest
    onBack: () => void
    onUpdate: (updates: Partial<ServiceRequest>) => void
}

const sections: { id: ProfileSection; label: string }[] = [
    { id: 'requestData', label: 'Данные обращения' },
    { id: 'serviceInfo', label: 'Служебная информация' },
]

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

    <nav className="profile-tabs" aria-label="Разделы карточки гражданина">
        {sections.map((section) => (
        <button
            key={section.id}
            type="button"
            className={`profile-tab ${
                activeSection === section.id ? 'profile-tab--active' : ''
            }`}
            aria-current={
                activeSection === section.id ? 'page' : undefined
            }
            onClick={() => setActiveSection(section.id)}
        >
            {section.label}
        </button>
        ))}
    </nav>

    <div className="request-profile-layout">
        {activeSection === 'requestData' && (
             <RequestDataSection
                draft={draft}
                employeesItems={employeesItems}
                onChange={updateDraft}
            />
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

            <RequestServiceInfoSection
                request={request}
                assignee={assignee}
            />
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