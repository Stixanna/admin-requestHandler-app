import { useCallback } from "react";
import { useApi } from "@/hooks/useApi";
import type { Citizen } from "@/types/citizen";
import type { ServiceRequest } from "@/types/request";
import type { Employee } from "@/types/employee";

export function useAppData() {
    const {
        data: citizenItems,
        setData: setCitizenItems,
        loading: citizensLoading,
        error: citizensError,
        refetch: refetchCitizens,
    } = useApi<Citizen[]>("/data/citizens.json");

    const {
        data: requestItems,
        setData: setRequestItems,
        loading: requestsLoading,
        error: requestsError,
        refetch: refetchRequests,
    } = useApi<ServiceRequest[]>("/data/requests.json");

    const {
        data: employeesItems,
        loading: employeesLoading,
        error: employeesError,
        refetch: refetchEmployees,
    } = useApi<Employee[]>("/data/employees.json");

    const isLoading = citizensLoading || requestsLoading || employeesLoading;
    const error = citizensError || requestsError || employeesError;

    const refetchAll = useCallback(() => {
        refetchCitizens();
        refetchRequests();
        refetchEmployees();
    }, [refetchCitizens, refetchRequests, refetchEmployees]);

    const saveCitizen =  (updatedCitizen: Citizen) => {
        setCitizenItems((current) => {
            if (current === null) {
                return null;
            }

            return current.map((citizen) =>
                citizen.id === updatedCitizen.id ? updatedCitizen : citizen,
            );
        });
    };

    return {
        citizenItems,
        requestItems,
        setRequestItems,
        employeesItems,
        isLoading,
        error,
        refetchAll,
        saveCitizen,
    };
}