import type { EmploymentRecord } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface EmploymentRecordsListProps {
    listItems: EmploymentRecord[]
    onUpdate: (id: string, updates: Partial<EmploymentRecord>) => void
    onRemove: (id: string) => void
}

export function EmploymentRecordsList({
    listItems,
    onUpdate,
    onRemove,
}: EmploymentRecordsListProps) {
    return (
        <div className="record-editor-list">
            {listItems.map((record) => {
                const fields: FieldConfig[] = [
                    {
                        name: 'organization',
                        label: 'Организация',
                        value: record.organization,
                        onChange: (organization) =>
                            onUpdate(record.id, { organization }),
                    },
                    {
                        name: 'position',
                        label: 'Должность',
                        value: record.position,
                        onChange: (position) =>
                            onUpdate(record.id, { position }),
                    },
                    {
                        name: 'status',
                        label: 'Статус места работы',
                        value: record.status,
                        options: [
                            { value: 'current', label: 'Текущее' },
                            { value: 'previous', label: 'Предыдущее' },
                        ],
                        onChange: (status) =>
                            onUpdate(record.id, {
                                status: status as EmploymentRecord['status'],
                            }),
                    },
                    {
                        name: 'startDate',
                        label: 'Дата начала',
                        type: 'date',
                        value: record.startDate,
                        onChange: (startDate) =>
                            onUpdate(record.id, {
                                startDate: startDate || undefined,
                            }),
                    },
                    {
                        name: 'endDate',
                        label: 'Дата окончания',
                        type: 'date',
                        value: record.endDate,
                        onChange: (endDate) =>
                            onUpdate(record.id, {
                                endDate: endDate || undefined,
                            }),
                    },
                ]

                return (
                    <article className="record-editor" key={record.id}>
                        <FormFields fields={fields} />

                        <button
                            className="record-delete-button"
                            type="button"
                            onClick={() => onRemove(record.id)}
                            aria-label={`Удалить место работы: ${record.organization || 'без названия'}`}
                        >
                            Удалить
                        </button>
                    </article>
                )
            })}
        </div>
    )
}