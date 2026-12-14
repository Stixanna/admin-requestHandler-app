
export function RecordListHeader({
    title, emptyMessage, isEmpty, addButtonLabel, onAdd, children,
}: RecordListHeaderProps) {
    return (
        <section className="profile-section">
            <h2>{title}</h2>

            {isEmpty && <p className="section-empty">{emptyMessage}</p>}

            <button
                className="secondary-button add-record-button"
                type="button"
                onClick={onAdd}
            >
                {addButtonLabel}
            </button>

            <div className="record-editor-list">{children}</div>
        </section>
    );
}

export interface RecordListHeaderProps {
    title: string;
    emptyMessage: string;
    isEmpty: boolean;
    addButtonLabel: string;
    onAdd: () => void;
    children: React.ReactNode;
}

