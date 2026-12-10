import { useState } from "react";
import { Sidebar, type AppPage } from "@/components/Sidebar";
import { CitizensPage } from "@/components/pages/CitizensPage";
import { DashboardPage } from "@/components/pages/DashboardPage";
import { RequestsPage } from "@/components/pages/RequestsPage";
import "./App.css"
import '@fontsource-variable/manrope';
import { useAppData } from "@/hooks/useAppData";

function App() {
    const [currPage, setCurrPage] = useState<AppPage>('dashboard');

    const {
        citizenItems,
        requestItems,
        setRequestItems,
        employeesItems,
        isLoading,
        error,
        refetchAll,
        saveCitizen,
    } = useAppData()

    const today = new Date().toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });

    return (
    <div className="app-layout">
        <Sidebar 
            currPage={currPage} 
            onNavigate={setCurrPage} />

        <div className="app-content">
            <header className="app-header border-b">
                <div className="header-label">
                    <span className="header-subtitle subtitle-color">{today[0].toUpperCase() + today.slice(1)}</span>
                    <span className="header-title font-extrabold">Центр управления</span>
                </div>
            </header>

            {(isLoading) && <p role="status">Загружаем данные граждан...</p>}

            {!isLoading && error && (
            <div className="error-wrapper" role="alert">
                <p>Не удалось загрузить информацию: {error}</p>
                <button className="secondary-button" type="button" onClick={refetchAll}>
                    Повторить загрузку
                </button>
            </div>
            )}

            {!isLoading && !error && citizenItems && requestItems && (
                <>
                {currPage === "dashboard" && (
                    <DashboardPage 
                        requests={requestItems} />
                )}

                {currPage === "requests" && (
                    <RequestsPage
                        requestItems={requestItems}
                        employeesItems={employeesItems}
                        setRequestItems={setRequestItems}
                        citizenItems={citizenItems}
                        onSaveCitizen={saveCitizen} />
                )}

                {currPage === "citizens" && (
                    <CitizensPage
                        citizenItems={citizenItems}
                        onSaveCitizen={saveCitizen} />
                    )}
                </>
            )}
        </div>
    </div>
    )
}

export default App