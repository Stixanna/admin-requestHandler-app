import type { Citizen } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface PersonalInfoSectionProps {
    citizen: Citizen
    onChange: (field: keyof Citizen, value: string) => void
}

export function PersonalInfoSection({
    citizen,
    onChange,
}: PersonalInfoSectionProps) {
    const fields: FieldConfig[] = [
        {
            name: 'lastName',
            label: 'Фамилия',
            value: citizen.lastName,
            onChange: (value) => onChange('lastName', value),
        },
        {
            name: 'firstName',
            label: 'Имя',
            value: citizen.firstName,
            onChange: (value) => onChange('firstName', value),
        },
        {
            name: 'middleName',
            label: 'Отчество',
            value: citizen.middleName,
            onChange: (value) => onChange('middleName', value),
        },
        {
            name: 'birthDate',
            label: 'Дата рождения',
            type: 'date',
            value: citizen.birthDate,
            onChange: (value) => onChange('birthDate', value),
        },
        {
            name: 'gender',
            label: 'Пол',
            value: citizen.gender,
            options: [
                { value: 'female', label: 'Женский' },
                { value: 'male', label: 'Мужской' },
                { value: 'not_specified', label: 'Не указан' },
            ],
            onChange: (value) => onChange('gender', value),
        },
        {
            name: 'citizenship',
            label: 'Гражданство',
            value: citizen.citizenship,
            onChange: (value) => onChange('citizenship', value),
        },
    ]

    return (
        <section className="profile-section">
            <h2>Основные сведения</h2>
            <FormFields fields={fields} />
        </section>
    )
}