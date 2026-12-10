import { useEffect, useState } from "react";

export const useApi = <T>(url: string, options?: RequestInit) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0)

    useEffect(() => {
        const fetchData = async (url: string) => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(url, options);
                if(!response.ok) {
                    throw new Error(`HTTP error status: ${response.status}`)
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError((err as Error).message);
            }
            finally {
                setLoading(false);
            }
        };

        fetchData(url)
    }, [url, reloadKey]);

    
    const clearData = () => {
        setData(null);
        setError(null);
    }
    
    const refetch = () => {
        setReloadKey((key) => key + 1)
    }

    return { data, setData, loading, error, clearData, refetch };
};
