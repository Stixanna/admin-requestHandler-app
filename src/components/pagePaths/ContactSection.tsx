import type { CitizenContacts } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface ContactSectionProps {
    contacts: CitizenContacts
    onChange: (updates: Partial<CitizenContacts>) => void
}

export function ContactSection({ contacts, onChange }: ContactSectionProps) {
    const fields: FieldConfig[] = [
        {
            name: 'phone',
            label: 'Телефон',
            type: 'tel',
            value: contacts.phone,
            onChange: (phone) => onChange({ phone: phone || undefined }),
        },
        {
            name: 'email',
            label: 'Электронная почта',
            type: 'email',
            value: contacts.email,
            onChange: (email) => onChange({ email: email || undefined }),
        },
        {
            name: 'preferredMethod',
            label: 'Предпочтительный способ связи',
            value: contacts.preferredMethod,
            options: [
                { value: 'phone', label: 'Телефон' },
                { value: 'email', label: 'Электронная почта' },
                { value: 'in_person', label: 'Личный визит' },
            ],
            onChange: (preferredMethod) =>
                onChange({
                    preferredMethod:
                        preferredMethod as CitizenContacts['preferredMethod'],
                }),
        },
    ]

    return (
        <section className="profile-section">
            <h2>Контактные данные</h2>
            <FormFields fields={fields} />
        </section>
    )
}