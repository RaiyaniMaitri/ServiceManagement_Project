// hooks/useFetch.ts
'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { AxiosResponse } from 'axios';

interface UseFetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFetch<T>(
  fetchFn: () => Promise<AxiosResponse<T>>,
  deps: unknown[] = []
): UseFetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchFn();
      if (isMounted.current) setData(res.data);
    } catch (err: unknown) {
      if (isMounted.current) {
        const msg = (err as { response?: { data?: { message?: string } }; message?: string })
          ?.response?.data?.message || 'An error occurred';
        setError(msg);
      }
    } finally {
      if (isMounted.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps]);

  useEffect(() => {
    isMounted.current = true;
    execute();
    return () => { isMounted.current = false; };
  }, [execute]);

  return { data, loading, error, refetch: execute };
}
