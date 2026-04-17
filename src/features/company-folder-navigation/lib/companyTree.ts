import type { CompanyTreeNode } from '@/shared/types/company';

export interface FlatCompanyNode {
  id: string;
  name: string;
  parentId: string;
}

export function flattenWithParent(
  nodes: readonly CompanyTreeNode[],
  parentId = '',
): FlatCompanyNode[] {
  if (!Array.isArray(nodes) || nodes.length === 0) {
    return [];
  }

  const out: FlatCompanyNode[] = [];
  for (const node of nodes) {
    out.push({ id: node.id, name: node.name, parentId });
    if (node.children.length > 0) {
      out.push(...flattenWithParent(node.children, node.id));
    }
  }
  return out;
}

export function findInTree(nodes: readonly CompanyTreeNode[], id: string): CompanyTreeNode | null {
  for (const node of nodes) {
    if (node.id === id) {
      return node;
    }
    if (node.children.length > 0) {
      const found = findInTree(node.children, id);
      if (found) {
        return found;
      }
    }
  }
  return null;
}

export function getBreadcrumbPath(
  flat: FlatCompanyNode[],
  nodeId: string | null,
): { id: string; name: string }[] {
  if (!nodeId) {
    return [];
  }

  const path: { id: string; name: string }[] = [];
  let currentId: string | null = nodeId;

  while (currentId) {
    const company = flat.find((item) => item.id === currentId);
    if (!company) {
      break;
    }
    path.unshift({ id: company.id, name: company.name });
    currentId = company.parentId || null;
  }

  return path;
}
