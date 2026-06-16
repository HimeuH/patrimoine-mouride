import React from 'react';
import { clsx } from 'clsx';

type Variant = 'elevated' | 'outlined' | 'filled';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
  image?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export default function Card({ variant = 'elevated', image, header, footer, className, children, ...props }: CardProps) {
  const styles: Record<Variant, string> = {
    elevated: 'bg-white border border-zinc-100 shadow-sm',
    outlined: 'bg-white border border-zinc-200',
    filled: 'bg-zinc-50 border border-transparent',
  };

  return (
    <div
      className={clsx('rounded-2xl overflow-hidden transition-shadow hover:shadow-md', styles[variant], className)}
      {...props}
    >
      {image ? <div className="aspect-[16/9] overflow-hidden">{image}</div> : null}
      {header ? <div className="px-4 pt-4">{header}</div> : null}
      <div className="px-4 py-4">{children}</div>
      {footer ? <div className="px-4 pb-4">{footer}</div> : null}
    </div>
  );
}

