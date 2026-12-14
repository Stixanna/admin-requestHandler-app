import type { InputHTMLAttributes } from 'react'

export type SelectOption = {
    label: string
    value: string
}

export type FieldConfig = {
    name: string
    label: string
    value: string | number | undefined
    onChange: (value: string) => void
    type?: InputHTMLAttributes<HTMLInputElement>['type']
    options?: SelectOption[]
}

export function FormFields({ fields }: { fields: FieldConfig[]; }) {
    return (
        <div className="request-edit-grid">
            {fields.map((field) => (
                <label className="filter-field" key={field.name}>
                    <span>{field.label}</span>

                    {field.options ? (
                        <select
                            value={field.value ?? ''}
                            onChange={(event) => field.onChange(event.target.value)}
                        >
                            {field.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <input
                            type={field.type ?? 'text'}
                            value={field.value ?? ''}
                            onChange={(event) => field.onChange(event.target.value)} />
                    )}
                </label>
            ))}
        </div>
    );
}
