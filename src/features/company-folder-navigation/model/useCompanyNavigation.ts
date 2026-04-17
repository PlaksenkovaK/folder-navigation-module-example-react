import { useCallback, useMemo, useState } from 'react';
import { useAuthCompaniesTree, useIsAdmin, useSelectedCompanyId } from '@/entities/auth/lib/hooks';
import type { CompanyTreeNode } from '@/shared/types/company';
import { findInTree, flattenWithParent, getBreadcrumbPath } from '../lib/companyTree';
import { useCompaniesTreeQuery } from './useCompanyTreeQuery';

const TREE_PAGE_SIZE = 10;

export interface CompanyNavigationPagination {
  total: number;
  hasNext: boolean;
  hasPrev: boolean;
  first: number;
  onPagePrev: () => void;
  onPageNext: () => void;
}

export interface UseCompanyNavigationResult {
  isAdmin: boolean;
  companiesTree: CompanyTreeNode[];
  breadcrumbPath: { id: string; name: string }[];
  currentLevelNodes: CompanyTreeNode[];
  isLoading: boolean;
  pagination: CompanyNavigationPagination | undefined;
}

export function useCompanyNavigation(selectedCompanyId: string | null): UseCompanyNavigationResult {
  const isAdmin = useIsAdmin();
  const companiesTreeFromStore = useAuthCompaniesTree();
  const headCompanyIdFromStore = useSelectedCompanyId();
  const [treeFirst, setTreeFirst] = useState(0);

  const treeQuery = useCompaniesTreeQuery({ first: treeFirst, max: TREE_PAGE_SIZE }, { enabled: isAdmin });

  const companiesTree = useMemo(() => {
    if (isAdmin) {
      return treeQuery.data?.companies ?? [];
    }

    const headId = headCompanyIdFromStore;
    if (!headId) {
      return [];
    }

    const head = findInTree(companiesTreeFromStore, headId);
    return head ? [head] : [];
  }, [companiesTreeFromStore, headCompanyIdFromStore, isAdmin, treeQuery.data?.companies]);

  const companiesFlat = useMemo(() => flattenWithParent(companiesTree), [companiesTree]);
  const breadcrumbPath = useMemo(
    () => getBreadcrumbPath(companiesFlat, selectedCompanyId),
    [companiesFlat, selectedCompanyId],
  );

  const currentFolderNode = useMemo(
    () => (selectedCompanyId ? findInTree(companiesTree, selectedCompanyId) : null),
    [companiesTree, selectedCompanyId],
  );

  const currentLevelNodes = useMemo(() => {
    if (currentFolderNode) {
      return currentFolderNode.children ?? [];
    }
    if (!isAdmin && headCompanyIdFromStore) {
      const head = findInTree(companiesTree, headCompanyIdFromStore);
      return head?.children ?? [];
    }
    return companiesTree;
  }, [companiesTree, currentFolderNode, headCompanyIdFromStore, isAdmin]);

  const handlePagePrev = useCallback(() => {
    setTreeFirst((value) => Math.max(0, value - TREE_PAGE_SIZE));
  }, []);

  const handlePageNext = useCallback(() => {
    setTreeFirst((value) => value + TREE_PAGE_SIZE);
  }, []);

  const pagination: CompanyNavigationPagination | undefined = isAdmin
    ? {
        total: treeQuery.data?.total ?? companiesTree.length,
        hasNext: treeQuery.data?.hasNext ?? false,
        hasPrev: treeQuery.data?.hasPrev ?? false,
        first: treeQuery.data?.first ?? treeFirst,
        onPagePrev: handlePagePrev,
        onPageNext: handlePageNext,
      }
    : undefined;

  return {
    isAdmin,
    companiesTree,
    breadcrumbPath,
    currentLevelNodes,
    isLoading: isAdmin ? treeQuery.isPending : false,
    pagination,
  };
}
