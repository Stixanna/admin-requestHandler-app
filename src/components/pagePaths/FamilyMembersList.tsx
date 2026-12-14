import type { FamilyMember } from '@/types/citizen'
import { FormFields, type FieldConfig } from '@/components/FormFields'

interface FamilyMembersListProps {
    listItems: FamilyMember[]
    onUpdate: (id: string, updates: Partial<FamilyMember>) => void
    onRemove: (id: string) => void
}

export function FamilyMembersList({
    listItems,
    onUpdate,
    onRemove,
}: FamilyMembersListProps) {
    return (
        <div className="record-editor-list">
            {listItems.map((member) => {
                const fields: FieldConfig[] = [
                    {
                        name: 'fullName',
                        label: 'ФИО',
                        value: member.fullName,
                        onChange: (fullName) =>
                            onUpdate(member.id, { fullName }),
                    },
                    {
                        name: 'relationship',
                        label: 'Родство',
                        value: member.relationship,
                        options: [
                            { value: 'spouse', label: 'Супруг или партнёр' },
                            { value: 'child', label: 'Ребёнок' },
                            { value: 'parent', label: 'Родитель' },
                            { value: 'other', label: 'Другое' },
                        ],
                        onChange: (relationship) =>
                            onUpdate(member.id, {
                                relationship:
                                    relationship as FamilyMember['relationship'],
                            }),
                    },
                    {
                        name: 'birthDate',
                        label: 'Дата рождения',
                        type: 'date',
                        value: member.birthDate,
                        onChange: (birthDate) =>
                            onUpdate(member.id, {
                                birthDate: birthDate || undefined,
                            }),
                    },
                ]

                return (
                    <article className="record-editor" key={member.id}>
                        <FormFields fields={fields} />

                        <button
                            className="record-delete-button"
                            type="button"
                            onClick={() => onRemove(member.id)}
                            aria-label={`Удалить запись о члене семьи: ${member.fullName || 'без имени'}`}
                        >
                            Удалить
                        </button>
                    </article>
                )
            })}
        </div>
    )
}