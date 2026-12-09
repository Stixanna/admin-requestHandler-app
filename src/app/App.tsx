import { useState } from "react";
import { Sidebar, type AppPage } from "@/components/Sidebar";
import { requests } from "@/data/requests";
import { citizens } from "@/data/citizens";
import { CitizensPage } from "@/components/pages/CitizensPage";
import { DashboardPage } from "@/components/pages/DashboardPage";
import { RequestsPage } from "@/components/pages/RequestsPage";
import type { Citizen } from "@/types/citizen";
import type { ServiceRequest } from "@/types/request";
import "./App.css"
import '@fontsource-variable/manrope';

function App() {
    const [currPage, setCurrPage] = useState<AppPage>('dashboard');
    const [requestItems, setRequestItems] = useState<ServiceRequest[]>(requests);
    const [citizenItems, setCitizenItems] = useState<Citizen[]>(citizens);

    const today = new Date().toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
    function saveCitizen(updCitizen: Citizen) {
        setCitizenItems((current) =>
            current.map((citizen) => 
                citizen.id === updCitizen.id 
                    ? updCitizen 
                    : citizen
            )
        )
    }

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
            {currPage === "dashboard" && (
                <DashboardPage 
                    requests={requestItems} />
            )}
            {currPage === "requests" && (
                <RequestsPage
                    requestItems={requestItems}
                    setRequestItems={setRequestItems}
                    citizenItems={citizenItems}
                    onSaveCitizen={saveCitizen} />
            )}
            {currPage === "citizens" && (
                <CitizensPage
                    citizenItems={citizenItems}
                    onSaveCitizen={saveCitizen} />

            )}
        </div>
    </div>
    )
}

export default App