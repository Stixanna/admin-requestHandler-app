export type AppPage = 'dashboard' | 'citizens' | 'requests'

interface SidebarProps {
    currPage: AppPage
    onNavigate: (page: AppPage) => void
}

const navigationItems: {
    id:AppPage,
    label: string,
    icon: string,
}[] = [
    {id: 'dashboard', label: 'Обзор', icon: '▦'},
    {id: 'requests', label: 'Обращения', icon: '▤'},
    {id: 'citizens', label: 'Картотека граждан', icon: '◉'},
]

export function Sidebar({currPage, onNavigate}: SidebarProps) {
    return(
    <aside className="sidebar border-r">
        <a className="sidebar-brand border-b" href="#" area-label="Реестр граждан">
            <span className="sidebar-brand-mark" aria-hidden="true">
                RC
            </span>
            <div className="brand-label">
                <span className="brand-title">Request controller</span>
                <span className="brand-subtitle">СИСТЕМА ОБРАЩЕНИЙ</span>
            </div>
        </a>

        <nav className="sidebar-nav" aria-label="Навигационная панель">
            <p className="sidebar-nav-caption">РАБОЧЕЕ ПРОСТРАНСТВО</p>

            {navigationItems.map((item) => (
                <button
                    key={item.id}
                    className={`sidebar-link ${currPage === item.id ? 'sidebar-link--active' : ''}`}
                    type={'button'}
                    aria-current={currPage === item.id ? 'page' : undefined}
                    onClick={() => onNavigate(item.id)} 
                >
                    <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
                    <span>{item.label}</span>
                </button>
            ))}
        </nav>
    </aside>
    )
}