import type { CitizenAddress } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface AddressSectionProps {
    address: CitizenAddress
    onChange: (updates: Partial<CitizenAddress>) => void
}

export function AddressSection({ address, onChange }: AddressSectionProps) {
    const fields: FieldConfig[] = [
        {
            name: 'region',
            label: 'Регион',
            value: address.region,
            onChange: (region) => onChange({ region }),
        },
        {
            name: 'city',
            label: 'Город',
            value: address.city,
            onChange: (city) => onChange({ city }),
        },
        {
            name: 'street',
            label: 'Улица',
            value: address.street,
            onChange: (street) => onChange({ street: street || undefined }),
        },
        {
            name: 'building',
            label: 'Дом',
            value: address.building,
            onChange: (building) => onChange({ building: building || undefined }),
        },
        {
            name: 'apartment',
            label: 'Квартира',
            value: address.apartment,
            onChange: (apartment) =>
                onChange({ apartment: apartment || undefined }),
        },
        {
            name: 'postalCode',
            label: 'Почтовый индекс',
            value: address.postalCode,
            onChange: (postalCode) =>
                onChange({ postalCode: postalCode || undefined }),
        },
    ]

    return (
        <section className="profile-section">
            <h2>Адрес</h2>
            <FormFields fields={fields} />
        </section>
    )
}