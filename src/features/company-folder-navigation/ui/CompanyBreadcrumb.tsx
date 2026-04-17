import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

export interface CompanyBreadcrumbProps {
  breadcrumbPath: { id: string; name: string }[];
  selectedCompanyId: string | null;
  onSelect: (id: string | null) => void;
  className?: string;
}

const segmentButtonClass = (active: boolean) =>
  active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground';

export function CompanyBreadcrumb({
  breadcrumbPath,
  selectedCompanyId,
  onSelect,
  className,
}: Readonly<CompanyBreadcrumbProps>) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-1 rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm',
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={segmentButtonClass(!selectedCompanyId)}
        onClick={() => onSelect(null)}
        aria-label="Главные организации"
      >
        <Home className="h-4 w-4 shrink-0 text-primary" />
        Главные орг.
      </Button>
      {breadcrumbPath.map((segment) => {
        const isCurrent = selectedCompanyId === segment.id;
        return (
          <span key={segment.id} className="flex items-center gap-1 text-muted-foreground">
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className={segmentButtonClass(isCurrent)}
              onClick={() => onSelect(segment.id)}
              aria-current={isCurrent ? 'page' : undefined}
            >
              {segment.name}
            </Button>
          </span>
        );
      })}
    </div>
  );
}
