import React from 'react';
import { clsx } from 'clsx';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps<C extends React.ElementType = 'button'> = {
  as?: C;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<C>, 'as'>;

const base =
  'inline-flex items-center justify-center rounded-xl font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors select-none min-h-[44px]';

const variants: Record<Variant, string> = {
  primary: 'bg-murid-green text-white hover:bg-murid-dark focus-visible:ring-murid-gold',
  secondary: 'bg-murid-gold text-murid-dark hover:bg-[#b8963e] focus-visible:ring-murid-gold',
  outline:
    'border border-zinc-300 text-zinc-800 hover:bg-zinc-50 focus-visible:ring-murid-green',
  ghost: 'text-zinc-800 hover:bg-zinc-100 focus-visible:ring-murid-green',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-400',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-3 py-2',
  md: 'text-base px-4 py-2.5',
  lg: 'text-base px-5 py-3',
};

export function Button<C extends React.ElementType = 'button'>(props: ButtonProps<C>) {
  const { as, className, children, variant = 'primary', size = 'md', loading, leftIcon, rightIcon, ...rest } = props as ButtonProps;
  const Component = (as || 'button') as any;

  return (
    <Component
      className={clsx(base, variants[variant], sizes[size], className, loading && 'opacity-80 pointer-events-none')}
      aria-busy={loading || undefined}
      {...rest}
    >
      {leftIcon ? <span className="mr-2 aria-hidden">{leftIcon}</span> : null}
      <span>{loading ? '...' : children}</span>
      {rightIcon ? <span className="ml-2 aria-hidden">{rightIcon}</span> : null}
    </Component>
  );
}

export default Button;

