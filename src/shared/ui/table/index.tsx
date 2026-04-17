import type { HTMLAttributes, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/utils';

export function Table({ className, ...props }: Readonly<TableHTMLAttributes<HTMLTableElement>>) {
  return <table {...props} className={cn('w-full border-collapse text-sm', className)} />;
}

export function TableHeader({ className, ...props }: Readonly<HTMLAttributes<HTMLTableSectionElement>>) {
  return <thead {...props} className={cn(className)} />;
}

export function TableBody({ className, ...props }: Readonly<HTMLAttributes<HTMLTableSectionElement>>) {
  return <tbody {...props} className={cn(className)} />;
}

export function TableRow({ className, ...props }: Readonly<HTMLAttributes<HTMLTableRowElement>>) {
  return <tr {...props} className={cn('border-b border-border last:border-b-0', className)} />;
}

export function TableHead({ className, ...props }: Readonly<ThHTMLAttributes<HTMLTableCellElement>>) {
  return <th {...props} className={cn('font-medium text-muted-foreground', className)} />;
}

export function TableCell({ className, ...props }: Readonly<TdHTMLAttributes<HTMLTableCellElement>>) {
  return <td {...props} className={cn(className)} />;
}
