export function InputField({
    label, 
    value, 
    type = 'text', 
    onChange,
}: {
    label: string;
    value?: string;
    type?: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="filter-field">
            <span>{label}</span>
            <input
                type={type}
                value={value ?? ''}
                onChange={(event) => onChange(event.target.value)} />
        </label>
    );
}
