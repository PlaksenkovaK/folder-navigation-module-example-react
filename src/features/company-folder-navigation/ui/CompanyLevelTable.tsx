import { Building2, ChevronRight } from 'lucide-react';
import type { CompanyTreeNode } from '@/shared/types/company';
import { cn } from '@/shared/lib/utils';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table';

export interface CompanyLevelTableProps {
  nodes: CompanyTreeNode[];
  selectedCompanyId: string | null;
  onDrillIn: (id: string) => void;
  className?: string;
}

export function CompanyLevelTable({
  nodes,
  selectedCompanyId,
  onDrillIn,
  className,
}: Readonly<CompanyLevelTableProps>) {
  return (
    <div className={cn('overflow-x-auto rounded-lg border border-border bg-card', className)}>
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border bg-muted/40">
            <TableHead className="px-3 py-2.5 text-left text-xs uppercase tracking-wide">Название</TableHead>
            <TableHead className="w-10 px-3 py-2.5" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {nodes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={2} className="px-3 py-6 text-center text-sm text-muted-foreground">
                {selectedCompanyId ? 'Нет дочерних организаций' : 'Нет организаций'}
              </TableCell>
            </TableRow>
          ) : (
            nodes.map((node) => {
              const hasChildren = node.children.length > 0;
              return (
                <TableRow
                  key={node.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => onDrillIn(node.id)}
                >
                  <TableCell className="px-3 py-2.5 font-medium">
                    <div className="inline-flex items-center gap-1.5">
                      <Building2
                        className={cn('h-4 w-4 shrink-0', hasChildren ? 'text-primary' : 'text-muted-foreground')}
                        aria-hidden
                      />
                      {node.name}
                    </div>
                  </TableCell>
                  <TableCell className="px-3 py-2.5">
                    {hasChildren && <ChevronRight className="h-4 w-4 text-muted-foreground" aria-hidden />}
                  </TableCell>
                </TableRow>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
