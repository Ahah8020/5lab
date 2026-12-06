import { useEffect, useState } from "react";

export function useLoad(load, key) {
    const [state, setState] = useState({ data: null, error: null, loading: true });
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
    const controller = new AbortController();
    
    setState({ data: null, error: null, loading: true });

    async function start() {
        try {
        const data = await load(key, controller.signal);
        if (!controller.signal.aborted) {
            setState({ data, error: null, loading: false });
        }
        } catch (error) {
        if (!controller.signal.aborted) {
            setState({ data: null, error, loading: false });
        }
        }
    }

    start();
    return () => controller.abort();
    }, [load, key, attempt]);

    const retry = () => setAttempt((n) => n + 1);
    return { ...state, retry };
}