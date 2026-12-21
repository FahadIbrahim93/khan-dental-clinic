import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'ghost' | 'white';
type Size = 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-cream hover:bg-primary-soft shadow-[0_10px_30px_-12px_rgba(11,107,91,0.7)]',
  outline:
    'border border-primary/25 text-primary bg-transparent hover:bg-primary hover:text-cream',
  ghost: 'text-ink/80 hover:text-ink hover:bg-ink/5',
  white: 'bg-cream text-ink hover:bg-mint shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)]',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-base',
};

interface ButtonProps extends HTMLAttributes<HTMLElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  type?: 'button' | 'submit';
  external?: boolean;
  children?: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    'focus-ring inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight transition-all duration-300 cursor-pointer',
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
