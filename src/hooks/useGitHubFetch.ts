import { useState, useCallback, useRef } from 'react';
import { FetchState } from '../types';

const BASE_URL = 'https://api.github.com';

export function useGitHubFetch<T>() {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    status: 'idle',
    error: null,
  });

  // Abort controller ref so we can cancel in-flight requests
  const abortRef = useRef<AbortController | null>(null);

  const fetch = useCallback(async (endpoint: string) => {
    // Cancel any previous request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState({ data: null, status: 'loading', error: null });

    try {
      const response = await window.fetch(`${BASE_URL}${endpoint}`, {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github.v3+json' },
      });

      if (!response.ok) {
        if (response.status === 404) throw new Error('User not found.');
        if (response.status === 403) throw new Error('API rate limit exceeded. Try again in a minute.');
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const data: T = await response.json();
      setState({ data, status: 'success', error: null });
      return data;
    } catch (err) {
      if ((err as Error).name === 'AbortError') return null;
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setState({ data: null, status: 'error', error: message });
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState({ data: null, status: 'idle', error: null });
  }, []);

  return { ...state, fetch, reset };
}
