import type { FieldConfig } from '@/components/FormFields'
import { FormFields } from '@/components/FormFields'
import type { Employee } from '@/types/employee'
import type { RequestPriority, RequestStatus, ServiceRequest } from '@/types/request'

interface RequestDataSectionProps {
    draft: ServiceRequest
    employeesItems: Employee[] | null
    onChange: (updates: Partial<ServiceRequest>) => void
}

const statusLabels: Record<RequestStatus, string> = {
    new: 'Новая',
    in_progress: 'В работе',
    resolved: 'Решена',
    rejected: 'Отклонена',
}

export function RequestDataSection({
    draft,
    employeesItems,
    onChange,
}: RequestDataSectionProps) {
    const fields: FieldConfig[] = [
        {
            name: 'subject',
            label: 'Тема',
            value: draft.subject,
            onChange: (subject) => onChange({ subject }),
        },
        {
            name: 'category',
            label: 'Категория',
            value: draft.category,
            onChange: (category) => onChange({ category }),
        },
        {
            name: 'status',
            label: 'Статус',
            value: draft.status,
            options: Object.entries(statusLabels).map(([value, label]) => ({
                value,
                label,
            })),
            onChange: (status) =>
                onChange({ status: status as RequestStatus }),
        },
        {
            name: 'priority',
            label: 'Приоритет',
            value: draft.priority,
            options: [
                { value: 'low', label: 'Низкий' },
                { value: 'normal', label: 'Обычный' },
                { value: 'high', label: 'Высокий' },
                { value: 'urgent', label: 'Срочный' },
            ],
            onChange: (priority) =>
                onChange({ priority: priority as RequestPriority }),
        },
        {
            name: 'dueAt',
            label: 'Срок исполнения',
            type: 'date',
            value: draft.dueAt,
            onChange: (dueAt) => onChange({ dueAt: dueAt || undefined }),
        },
        {
            name: 'assigneeEmployeeId',
            label: 'Исполнитель',
            value: draft.assigneeEmployeeId,
            options: [
                { value: '', label: 'Не назначен' },
                ...(employeesItems ?? [])
                    .filter((employee) => employee.status === 'active')
                    .map((employee) => ({
                        value: employee.id,
                        label: `${employee.fullName} — ${employee.department}`,
                    })),
            ],
            onChange: (assigneeEmployeeId) =>
                onChange({
                    assigneeEmployeeId: assigneeEmployeeId || undefined,
                }),
        },
    ]

    return (
        <section className="profile-section">
            <FormFields fields={fields} />

            <label className="filter-field request-description-field">
                <span>Описание обращения</span>
                <textarea
                    rows={6}
                    value={draft.description}
                    onChange={(event) =>
                        onChange({ description: event.target.value })
                    }
                />
            </label>
        </section>
    )
}