import type { EducationRecord } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface EducationRecordsListProps {
    listItems: EducationRecord[]
    onUpdate: (id: string, updates: Partial<EducationRecord>) => void
    onRemove: (id: string) => void
}

export function EducationRecordsList({
    listItems,
    onUpdate,
    onRemove,
}: EducationRecordsListProps) {
    return (
        <div className="record-editor-list">
            {listItems.map((record) => {
                const fields: FieldConfig[] = [
                    {
                        name: 'institution',
                        label: 'Учебное заведение',
                        value: record.institution,
                        onChange: (institution) =>
                            onUpdate(record.id, { institution }),
                    },
                    {
                        name: 'specialty',
                        label: 'Специальность',
                        value: record.specialty,
                        onChange: (specialty) =>
                            onUpdate(record.id, { specialty }),
                    },
                    {
                        name: 'level',
                        label: 'Уровень образования',
                        value: record.level,
                        onChange: (level) =>
                            onUpdate(record.id, { level }),
                    },
                    {
                        name: 'graduationYear',
                        label: 'Год окончания',
                        type: 'number',
                        value: record.graduationYear ?? '',
                        onChange: (value) =>
                            onUpdate(record.id, {
                                graduationYear: value ? Number(value) : undefined,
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
                            aria-label={`Удалить учебное заведение: ${record.institution || 'без названия'}`}
                        >
                            Удалить
                        </button>
                    </article>
                )
            })}
        </div>
    )
}