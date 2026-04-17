import axios from 'axios';
import { MOCK_COMPANY_TREE } from '@/shared/mocks/companies';
import type { CompanyTreeNode } from '@/shared/types/company';

interface GetTreeParams {
  first: number;
  max: number;
  search?: string;
}

interface CompaniesTreeResponse {
  companies: CompanyTreeNode[];
  total: number;
  first: number;
  hasPrev: boolean;
  hasNext: boolean;
}

const httpClient = axios.create({
  baseURL: '/api',
  timeout: 1500,
});

function filterCompaniesBySearch(nodes: CompanyTreeNode[], search?: string): CompanyTreeNode[] {
  if (!search) {
    return nodes;
  }

  const value = search.trim().toLowerCase();
  if (!value) {
    return nodes;
  }

  return nodes.filter((node) => node.name.toLowerCase().includes(value));
}
/**
 * Mock API for company tree.
 */
export const authzCompaniesApi = {
  async getTree({ first, max, search }: GetTreeParams): Promise<CompaniesTreeResponse> {
    const filtered = filterCompaniesBySearch(MOCK_COMPANY_TREE, search);
    const total = filtered.length;
    const safeFirst = Math.max(0, first);
    const page = filtered.slice(safeFirst, safeFirst + max);

    const response = await httpClient.get<CompaniesTreeResponse>('/companies/tree', {
      params: { first: safeFirst, max, search },
      adapter: async (config) => ({
        data: {
          companies: page,
          total,
          first: safeFirst,
          hasPrev: safeFirst > 0,
          hasNext: safeFirst + max < total,
        },
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      }),
    });

    return response.data;
  },
};
