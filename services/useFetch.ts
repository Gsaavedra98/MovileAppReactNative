// fetchMovies

import { useCallback, useEffect, useState} from 'react';

const useFetch = <T>(FetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const result = await FetchFunction();

            setData(result);
        } catch (err) {
            //@ts-ignore
            setError(err instanceof Error ? err : new Error('Anerror occurred'));
        } finally {
            setLoading(false);
        }
    }, [FetchFunction]);

    const reset = () => {
        setData(null);
        setError(null);
        setLoading(false);
    }

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, [autoFetch, fetchData]);

    return { data, loading, error, refetch: fetchData, reset };
}

export default useFetch;