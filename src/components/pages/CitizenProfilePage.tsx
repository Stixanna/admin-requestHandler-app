import { useState } from 'react'
import type { Citizen, CitizenAddress, CitizenContacts, EducationRecord, EmploymentRecord, FamilyMember } from '@/types/citizen'
import type { SubmitEvent } from 'react'
import { RecordListHeader } from '@/components/RecordListHeader';
import { PersonalInfoSection } from '../pagePaths/PersonalInfoSection';
import { AddressSection } from '@/components/pagePaths/AddressSection';
import { ContactSection } from '@/components/pagePaths/ContactSection';
import { FamilyMembersList } from '@/components/pagePaths/FamilyMembersList';
import { EducationRecordsList } from '../pagePaths/EducationRecordsList';
import { EmploymentRecordsList } from '../pagePaths/EmploymentRecordsList';

type ProfileSection =
    'personal'
    | 'address'
    | 'contacts'
    | 'family'
    | 'education'
    | 'employment';

type CitizenFields = {
    address: CitizenAddress
    contacts: CitizenContacts
    familyMembers: FamilyMember
    education: EducationRecord
    employment: EmploymentRecord
}

type NewRecords = {
    familyMembers: Omit<FamilyMember, 'id'>
    education: Omit<EducationRecord, 'id'>
    employment: Omit<EmploymentRecord, 'id'>
}

const sections: { id: ProfileSection; label: string }[] = [
    { id: 'personal', label: 'Основные сведения' },
    { id: 'address', label: 'Адрес' },
    { id: 'contacts', label: 'Контакты' },
    { id: 'family', label: 'Семья' },
    { id: 'education', label: 'Образование' },
    { id: 'employment', label: 'Занятость' },
]

interface CitizenProfilePageProps {
    citizen: Citizen
    onBack: () => void
    onSave: (citizen: Citizen) => void
}

export function CitizenProfilePage({
    citizen,
    onBack,
    onSave,
}: CitizenProfilePageProps) {
    const [draft, setDraft] = useState<Citizen>(citizen);
    const [activeSection, setActiveSection] = useState<ProfileSection>('personal');

    const fullName = [
        draft.lastName,
        draft.firstName,
        draft.middleName,
    ]
    .filter(Boolean)
    .join(' ');

    const hasChanges = JSON.stringify(draft) !== JSON.stringify(citizen);

    function updateCitizenField<K extends keyof CitizenFields>(
        field: K,
        updates: Partial<CitizenFields[K]>,
        id?: string,
    ) {
        setDraft((current) => {
            const value = current[field]

            if (Array.isArray(value)) {
            return {
                ...current,
                [field]: value.map((record) =>
                    record.id === id ? { ...record, ...updates } : record,
                ),
            }
            }

            return {
                ...current,
                [field]: { ...value, ...updates },
            }
        })
    }

    function handleSave(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        const todayISODate = () => {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');

            return `${year}-${month}-${day}`;
        }

        const updatedCitizen = {
            ...draft,
            updatedAt: todayISODate(),
        }

        onSave(updatedCitizen)
        setDraft(updatedCitizen)
    }

    function handleCancel() {
        setDraft(citizen)
    }

    function addRecord<K extends keyof NewRecords>(
        collection: K,
        record: NewRecords[K],
    ) {
        const recordId = `${collection}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

        setDraft((current) => ({
            ...current,
            [collection]: [
                ...current[collection],
                {
                    ...record,
                    id: recordId,
                },
            ],
        }))
    }

    function removeRecord<K extends keyof NewRecords>(
        collection: K,
        id: string,
    ) {
        setDraft((current) => ({
            ...current,
            [collection]: current[collection].filter(
            (record) => record.id !== id,
            ),
        }))
    }

    return (
    <main className="page">
    <button className="back-button" type="button" onClick={onBack}>
        ← Назад
    </button>

    <header className="profile-header">
        <div>
            <h1>{fullName}</h1>
            <p className="profile-id">ID: {draft.id}</p>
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

    <form className="profile-form" onSubmit={handleSave}>
        {activeSection === 'personal' && (
            <PersonalInfoSection
                citizen={draft}
                onChange={(field, value) =>
                    setDraft((current) => ({
                        ...current,
                        [field]: field === 'middleName' ? value || undefined : value,
                    }))
                }
            />
        )}

        {activeSection === 'address' && (
            <AddressSection
                address={draft.address}
                onChange={(updates) => updateCitizenField('address', updates)}
            />
        )}

        {activeSection === 'contacts' && (
            <ContactSection
                contacts={draft.contacts}
                onChange={(updates) => updateCitizenField('contacts', updates)}
            />
        )}

        {activeSection === 'family' && (
            <RecordListHeader
                title="Состав семьи"
                emptyMessage="Сведения о членах семьи не добавлены."
                isEmpty={draft.familyMembers.length === 0}
                addButtonLabel="+ Добавить члена семьи"
                onAdd={() =>
                    addRecord('familyMembers', {
                        fullName: '',
                        relationship: 'other',
                    })
                }
            >
                <FamilyMembersList
                    listItems={draft.familyMembers}
                    onUpdate={(id, updates) =>
                        updateCitizenField('familyMembers', updates, id)
                    }
                    onRemove={(id) => removeRecord('familyMembers', id)}
                />
            </RecordListHeader>
        )}

        {activeSection === 'education' && (
            <RecordListHeader
                title="Учебные заведения"
                emptyMessage="Сведения об образовании не добавлены."
                isEmpty={draft.education.length === 0}
                addButtonLabel="+ Добавить учебное заведение"
                onAdd={() =>
                    addRecord('education', {
                        institution: '',
                        specialty: '',
                        level: '',
                    })
                }
            >
                <EducationRecordsList
                    listItems={draft.education}
                    onUpdate={(id, updates) => updateCitizenField('education', updates, id)}
                    onRemove={(id) => removeRecord('education', id)}
                />
            </RecordListHeader>
        )}

        {activeSection === 'employment' && (
            <RecordListHeader
                title="Занятость"
                emptyMessage="Сведения о занятости не добавлены."
                isEmpty={draft.employment.length === 0}
                addButtonLabel="+ Добавить место работы"
                onAdd={() =>
                    addRecord('employment', {
                        organization: '',
                        position: '',
                        status: 'current',
                    })
                }
            >
                <EmploymentRecordsList
                    listItems={draft.employment}
                    onUpdate={(id, updates) => updateCitizenField('employment', updates, id)}
                    onRemove={(id) => removeRecord('employment', id)}
                />
            </RecordListHeader>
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
            <button className="primary-button" type="submit" disabled={!hasChanges}>
                Сохранить
            </button>
        </div>
    </form>
    </main>
    )
}