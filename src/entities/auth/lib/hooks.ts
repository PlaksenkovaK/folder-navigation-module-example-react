import { useMemo } from 'react';
import { MOCK_COMPANY_TREE } from '@/shared/mocks/companies';
import type { CompanyTreeNode } from '@/shared/types/company';

const MOCK_IS_ADMIN = true;
const MOCK_SELECTED_COMPANY_ID: string | null = 'root-1';

export function useIsAdmin(): boolean {
  return MOCK_IS_ADMIN;
}

export function useSelectedCompanyId(): string | null {
  return MOCK_SELECTED_COMPANY_ID;
}

export function useAuthCompaniesTree(): CompanyTreeNode[] {
  return useMemo(() => MOCK_COMPANY_TREE, []);
}
