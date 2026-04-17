import { cn } from '@/shared/lib/utils';

interface LoadingViewProps {
  message?: string;
  className?: string;
}

export function LoadingView({ message = 'Загрузка...', className }: Readonly<LoadingViewProps>) {
  return (
    <div className={cn('flex items-center gap-3 rounded-lg border border-border bg-card p-4', className)}>
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      <span className="text-sm text-muted-foreground">{message}</span>
    </div>
  );
}
