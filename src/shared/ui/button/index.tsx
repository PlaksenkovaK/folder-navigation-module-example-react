import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/utils';

type ButtonVariant = 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  ghost: 'border-transparent bg-transparent hover:bg-muted/70',
  outline: 'border-border bg-card hover:bg-muted/50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 px-2 text-xs',
  md: 'h-10 px-4 text-sm',
};

export function Button({
  className,
  variant = 'outline',
  size = 'md',
  type = 'button',
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-1 rounded-md border font-medium transition disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    />
  );
}
