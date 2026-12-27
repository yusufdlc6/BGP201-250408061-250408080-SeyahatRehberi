import { useCallback, useEffect, useRef, useState } from 'react';

/** Yenilemeler çakışırsa yalnızca son isteğin sonucunu uygula. */
export function useLoad<T>(load: () => Promise<T>, initial: T, message: string) {
  const [data, setData] = useState<T>(initial);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const latest = useRef(0);

  const request = useCallback(() => {
    const id = ++latest.current;
    return load().then((result) => {
      if (latest.current === id) {
        setData(result);
        setError(null);
      }
    }).catch(() => {
      if (latest.current === id) setError(message);
    }).finally(() => {
      if (latest.current === id) setLoading(false);
    });
  }, [load, message]);

  useEffect(() => {
    void request();
    return () => { latest.current += 1; };
  }, [request]);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    return request();
  }, [request]);

  return { data, setData, loading, error, reload };
}
