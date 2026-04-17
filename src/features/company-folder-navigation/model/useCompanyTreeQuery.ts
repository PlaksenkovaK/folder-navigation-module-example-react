import { useQuery } from '@tanstack/react-query';
import { authzCompaniesApi } from '@/shared/api/companies';

export interface UseCompaniesTreeQueryParams {
  first: number;
  max: number;
  search?: string;
}

export interface UseCompaniesTreeQueryOptions {
  enabled?: boolean;
}

export function useCompaniesTreeQuery(
  params: UseCompaniesTreeQueryParams,
  options?: UseCompaniesTreeQueryOptions,
) {
  const { first, max, search } = params;
  const searchTrim = search?.trim() || undefined;

  return useQuery({
    queryKey: ['companiesTree', { first, max, search: searchTrim }],
    queryFn: () =>
      authzCompaniesApi.getTree({
        first,
        max,
        ...(searchTrim ? { search: searchTrim } : {}),
      }),
    enabled: options?.enabled ?? true,
  });
}
