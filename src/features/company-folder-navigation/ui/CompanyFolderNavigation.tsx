import { CompanyBreadcrumb } from './CompanyBreadcrumb';
import { CompanyLevelTable } from './CompanyLevelTable';
import { useCompanyNavigation } from '../model';
import { LoadingView } from '@/shared/ui/loading';
import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/lib/utils';

export interface CompanyFolderNavigationProps {
  selectedCompanyId: string | null;
  onSelect: (id: string | null) => void;
  className?: string;
}

const TREE_PAGE_SIZE = 10;

export function CompanyFolderNavigation({
  selectedCompanyId,
  onSelect,
  className,
}: Readonly<CompanyFolderNavigationProps>) {
  const { companiesTree, breadcrumbPath, currentLevelNodes, isLoading, pagination } =
    useCompanyNavigation(selectedCompanyId);

  if (isLoading && companiesTree.length === 0) {
    return <LoadingView message="Загрузка организаций..." className={className} />;
  }

  if (companiesTree.length === 0) {
    return <p className={cn('py-6 text-center text-sm text-muted-foreground', className)}>Нет организаций</p>;
  }

  const showPagination = pagination && pagination.total > TREE_PAGE_SIZE;

  return (
    <div className={cn('space-y-4', className)}>
      <CompanyBreadcrumb
        breadcrumbPath={breadcrumbPath}
        selectedCompanyId={selectedCompanyId}
        onSelect={onSelect}
      />
      <h3 className="text-xs font-semibold uppercase tracking-wide text-primary">
        {selectedCompanyId ? 'Дочерние организации' : 'Организации в корне'}
      </h3>
      <CompanyLevelTable
        nodes={currentLevelNodes}
        selectedCompanyId={selectedCompanyId}
        onDrillIn={(id) => onSelect(id)}
      />
      {showPagination && (
        <nav className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Пагинация организаций">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!pagination.hasPrev}
            onClick={pagination.onPagePrev}
            aria-label="Предыдущая страница"
          >
            ←
          </Button>
          <span aria-live="polite">
            {pagination.first + 1}–{Math.min(pagination.first + TREE_PAGE_SIZE, pagination.total)} /{' '}
            {pagination.total}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!pagination.hasNext}
            onClick={pagination.onPageNext}
            aria-label="Следующая страница"
          >
            →
          </Button>
        </nav>
      )}
    </div>
  );
}
