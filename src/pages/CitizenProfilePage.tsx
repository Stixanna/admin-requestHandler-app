import { useState } from 'react'
import type { Citizen, CitizenAddress, CitizenContacts, EducationRecord, EmploymentRecord, FamilyMember } from '@/types/citizen'
import type { SubmitEvent } from 'react'

type ProfileSection =
    'personal'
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

interface CitizenProfilePageProps {
    citizen: Citizen
    onBack: () => void
    onSave: (citizen: Citizen) => void
}

const sections: { id: ProfileSection; label: string }[] = [
    { id: 'personal', label: 'Основные сведения' },
    { id: 'contacts', label: 'Контакты' },
    { id: 'family', label: 'Семья' },
    { id: 'education', label: 'Образование' },
    { id: 'employment', label: 'Занятость' },
]

function InputField({
    label,
    value,
    type = 'text',
    onChange,
}: {
    label: string
    value?: string
    type?: string
    onChange: (value: string) => void
}) {
    return (
        <label className="filter-field">
        <span>{label}</span>
        <input
            type={type}
            value={value ?? ''}
            onChange={(event) => onChange(event.target.value)}
        />
        </label>
    )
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
        <section className="profile-section">
            <h2>Основные сведения</h2>

            <div className="request-edit-grid">
                <InputField
                    label="Фамилия"
                    value={draft.lastName}
                    onChange={(lastName) =>
                    setDraft((current) => ({ ...current, lastName }))
                    }
                />
                <InputField
                    label="Имя"
                    value={draft.firstName}
                    onChange={(firstName) =>
                    setDraft((current) => ({ ...current, firstName }))
                    }
                />
                <InputField
                    label="Отчество"
                    value={draft.middleName}
                    onChange={(middleName) =>
                    setDraft((current) => ({
                        ...current,
                        middleName: middleName || undefined,
                    }))
                    }
                />
                <InputField
                    label="Дата рождения"
                    type="date"
                    value={draft.birthDate}
                    onChange={(birthDate) =>
                    setDraft((current) => ({ ...current, birthDate }))
                    }
                />

                <label className="filter-field">
                    <span>Пол</span>
                    <select
                        value={draft.gender}
                        onChange={(event) =>
                            setDraft((current) => ({...current, gender: event.target.value as Citizen['gender']}))
                        }
                    >
                    <option value="female">Женский</option>
                    <option value="male">Мужской</option>
                    <option value="not_specified">Не указан</option>
                    </select>
                </label>

                <InputField
                    label="Гражданство"
                    value={draft.citizenship}
                    onChange={(citizenship) => setDraft((current) => ({ ...current, citizenship }))}
                />
            </div>

            <h2 className="subsection-title">Адрес</h2>
            <div className="request-edit-grid">
                <InputField
                    label="Регион"
                    value={draft.address.region}
                    onChange={(region) => updateCitizenField('address', { region })}
                />
                <InputField
                    label="Город"
                    value={draft.address.city}
                    onChange={(city) => updateCitizenField('address', { city })}
                />
                <InputField
                    label="Улица"
                    value={draft.address.street}
                    onChange={(street) => updateCitizenField('address', { street: street || undefined })}

                />
                <InputField
                    label="Дом"
                    value={draft.address.building}
                    onChange={(building) => updateCitizenField('address', { building: building || undefined })}
                />
                <InputField
                    label="Квартира"
                    value={draft.address.apartment}
                    onChange={(apartment) => updateCitizenField('address', { apartment: apartment || undefined })}
                />
                <InputField
                    label="Почтовый индекс"
                    value={draft.address.postalCode}
                    onChange={(postalCode) => updateCitizenField('address', { postalCode: postalCode || undefined })}
                />
            </div>
        </section>
        )}

        {activeSection === 'contacts' && (
        <section className="profile-section">
            <h2>Контактные данные</h2>

            <div className="request-edit-grid">
                <InputField
                    label="Телефон"
                    type="tel"
                    value={draft.contacts.phone}
                    onChange={(phone) => updateCitizenField('contacts', { phone: phone || undefined })}
                />
                <InputField
                    label="Электронная почта"
                    type="email"
                    value={draft.contacts.email}
                    onChange={(email) => updateCitizenField('contacts', { email: email || undefined })}
                />

                <label className="filter-field">
                    <span>Предпочтительный способ связи</span>
                    <select
                        value={draft.contacts.preferredMethod}
                        onChange={(event) =>
                            updateCitizenField('contacts', {
                                preferredMethod: event.target.value as CitizenContacts['preferredMethod'],
                            })
                        }
                    >
                        <option value="phone">Телефон</option>
                        <option value="email">Электронная почта</option>
                        <option value="in_person">Личный визит</option>
                    </select>
                </label>
            </div>
        </section>
        )}

        {activeSection === 'family' && (
        <section className="profile-section">
            <h2>Состав семьи:</h2>

            {draft.familyMembers.length === 0 && (
            <p className="section-empty">
                Сведения о членах семьи не добавлены.
            </p>
            )}

            <button
                className="secondary-button add-record-button"
                type="button"
                onClick={() =>
                    addRecord('familyMembers', {
                        fullName: '',
                        relationship: 'other',
                    })
                }
            >
            + Добавить члена семьи
            </button>

            <div className="record-editor-list">
                {draft.familyMembers.map((member) => (
                    <article className="record-editor" key={member.id}>
                        <div className="record-editor-grid">
                            <InputField
                                label="ФИО"
                                value={member.fullName}
                                onChange={(fullName) => updateCitizenField('familyMembers', { fullName }, member.id)}
                            />
                            <label className="filter-field">
                            <span>Родство</span>
                            <select
                                value={member.relationship}
                                onChange={(event) =>
                                    updateCitizenField('familyMembers', {
                                        relationship: event.target.value as FamilyMember['relationship'],
                                    }, member.id)
                                }
                            >
                                <option value="spouse">Супруг или партнёр</option>
                                <option value="child">Ребёнок</option>
                                <option value="parent">Родитель</option>
                                <option value="other">Другое</option>
                            </select>
                            </label>
                            <InputField
                                label="Дата рождения"
                                type="date"
                                value={member.birthDate}
                                onChange={(birthDate) => updateCitizenField('familyMembers', { birthDate: birthDate || undefined }, member.id)}
                            />
                        </div>

                        <button
                            className="record-delete-button"
                            type="button"
                            onClick={() => removeRecord('familyMembers', member.id)}
                            aria-label={`Удалить запись о члене семьи: ${member.fullName || 'без имени'}`}
                        >
                            Удалить
                        </button>
                    </article>
                ))}
            </div>
        </section>
        )}

        {activeSection === 'education' && (
        <section className="profile-section">
            <h2>Учебные заведения</h2>

            {draft.education.length === 0 && (
            <p className="section-empty">
                Сведения об образовании не добавлены.
            </p>
            )}

            <button
                className="secondary-button add-record-button"
                type="button"
                onClick={() =>
                    addRecord('education', {
                        institution: '',
                        specialty: '',
                        level: '',
                    })
                }
                >
                + Добавить учебное заведение
            </button>

            <div className="record-editor-list">
                {draft.education.map((record) => (
                    <article className="record-editor" key={record.id}>
                        <div className="record-editor-grid">
                            <InputField
                                label="Учебное заведение"
                                value={record.institution}
                                onChange={(institution) => updateCitizenField('education', { institution }, record.id)}
                            />
                            <InputField
                                label="Специальность"
                                value={record.specialty}
                                onChange={(specialty) => updateCitizenField('education', { specialty }, record.id)}
                            />
                            <InputField
                                label="Уровень образования"
                                value={record.level}
                                onChange={(level) => updateCitizenField('education', { level }, record.id)}
                            />
                            <InputField
                                label="Год окончания"
                                type="number"
                                value={
                                    record.graduationYear
                                    ? String(record.graduationYear)
                                    : ''
                                }
                                onChange={(value) => updateCitizenField('education', 
                                    { graduationYear: value ? Number(value) : undefined }, record.id)
                                }
                            />

                        </div>

                        <button
                            className="record-delete-button"
                            type="button"
                            onClick={() => removeRecord('education', record.id)}
                            aria-label={`Удалить учебное заведение: ${record.institution || 'без названия'}`}
                        >
                            Удалить
                        </button>

                    </article>
                ))}
            </div>
        </section>
        )}

        {activeSection === 'employment' && (
        <section className="profile-section">
            <h2>Занятость</h2>

            {draft.employment.length === 0 && (
                <p className="section-empty">
                    Сведения о занятости не добавлены.
                </p>
            )}

            <button
                className="secondary-button add-record-button"
                type="button"
                onClick={() =>
                    addRecord('employment', {
                        organization: '',
                        position: '',
                        status: 'current',
                    })
                }
                >
                + Добавить место работы
            </button>

            <div className="record-editor-list">
            {draft.employment.map((record) => (
                <article className="record-editor" key={record.id}>
                    <div className="record-editor-grid">
                        <InputField
                            label="Организация"
                            value={record.organization}
                            onChange={(organization) => updateCitizenField('employment', { organization }, record.id)}
                        />
                        <InputField
                            label="Должность"
                            value={record.position}
                            onChange={(position) => updateCitizenField('employment', { position }, record.id)}
                        />
                        <label className="filter-field">
                        <span>Статус места работы</span>
                        <select
                            value={record.status}
                            onChange={(event) =>
                                updateCitizenField('employment', {
                                    status: event.target.value as EmploymentRecord['status'],
                                }, record.id)
                            }
                        >
                            <option value="current">Текущее</option>
                            <option value="previous">Предыдущее</option>
                        </select>
                        </label>
                        <InputField
                            label="Дата начала"
                            type="date"
                            value={record.startDate}
                            onChange={(startDate) => updateCitizenField('employment', { startDate: startDate || undefined }, record.id)}
                        />
                        <InputField
                            label="Дата окончания"
                            type="date"
                            value={record.endDate}
                            onChange={(endDate) => updateCitizenField('employment', { endDate: endDate || undefined }, record.id)}
                        />

                    </div>

                    <button
                        className="record-delete-button"
                        type="button"
                        onClick={() => removeRecord('employment', record.id)}
                        aria-label={`Удалить место работы: ${record.organization || 'без названия'}`}
                    >
                        Удалить
                    </button>

                </article>
            ))}
            </div>
        </section>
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