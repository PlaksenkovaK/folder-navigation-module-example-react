import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

const DEFAULT_PARAM_NAME = 'companyId';

export function useCompanyQueryCache(
  paramName: string = DEFAULT_PARAM_NAME,
): [string | null, (id: string | null) => void] {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCompanyId = useMemo(() => {
    const value = searchParams.get(paramName);
    return value && value.length > 0 ? value : null;
  }, [paramName, searchParams]);

  const setSelectedCompanyId = useCallback(
    (id: string | null) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (id && id.length > 0) {
          next.set(paramName, id);
        } else {
          next.delete(paramName);
        }
        return next;
      });
    },
    [paramName, setSearchParams],
  );

  return [selectedCompanyId, setSelectedCompanyId];
}
