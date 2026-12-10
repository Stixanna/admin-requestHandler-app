import { useState } from "react";
import { Sidebar, type AppPage } from "@/components/Sidebar";
import { CitizensPage } from "@/components/pages/CitizensPage";
import { DashboardPage } from "@/components/pages/DashboardPage";
import { RequestsPage } from "@/components/pages/RequestsPage";
import { useApi } from '@/hooks/useApi'
import type { Citizen } from "@/types/citizen";
import type { ServiceRequest } from "@/types/request";
import type { Employee } from "@/types/employee";
import "./App.css"
import '@fontsource-variable/manrope';

function App() {
    const [currPage, setCurrPage] = useState<AppPage>('dashboard');

    const {
        data: citizenItems,
        setData: setCitizenItems,
        loading: citizensLoading,
        error: citizensError,
        refetch: refetchCitizens,
    } = useApi<Citizen[]>('/data/citizens.json')

    const {
        data: requestItems,
        setData: setRequestItems,
        loading: requestsLoading,
        error: requestsError,
        refetch: refetchRequests,
    } = useApi<ServiceRequest[]>('/data/requests.json')

    const {
        data: employeesItems,
        setData: setEmployeesItems,
        loading: employeesLoading,
        error: employeesError,
        refetch: refetchEmployees,
    } = useApi<Employee[]>('/data/employees.json')

    const isLoading = citizensLoading || requestsLoading || employeesLoading
    const error = citizensError || requestsError || employeesError

    const today = new Date().toLocaleDateString("ru-RU", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
    
    function saveCitizen(updatedCitizen: Citizen) {
        setCitizenItems((current) => {
            if (current === null) {
                return null
            }

            return current.map((citizen) =>
                citizen.id === updatedCitizen.id ? updatedCitizen : citizen,
            )
        })
    }

    function refetchAll(){
        refetchCitizens();
        refetchRequests();
        refetchEmployees();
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

            {(isLoading) && <p role="status">Загружаем данные граждан...</p>}

            {!isLoading && error && (
            <div className="error-wrapper" role="alert">
                <p>Не удалось загрузить информацию: {citizensError || requestsError}</p>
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