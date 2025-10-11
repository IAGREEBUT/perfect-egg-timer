import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import styles from './Button.module.css';

const colorVariants = [
  'primary',
  'secondary',
  'error',
  'warning',
  'info',
  'success',
] as const;

const compoundVariants = colorVariants.flatMap(color => [
  {
    variant: 'contained' as const,
    color: color,
    class: `bg-${color} text-white hover:bg-${color}/04 ripple focus-visible:ring-0`,
  },
  {
    variant: 'outlined' as const,
    color: color,
    class: `border-${color}/50 text-${color} border bg-white hover:bg-${color}/04 ripple focus-visible:ring-0`,
  },
  {
    variant: 'text' as const,
    color: color,
    class: `text-${color} bg-white hover:bg-${color}/04 ripple focus-visible:ring-0`,
  },
]);

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md transition-colors disabled:pointer-events-none ring-offset-background overflow-hidden font-medium disabled:text-disabled/38',
  {
    variants: {
      variant: {
        contained:
          'bg-primary text-white ripple focus-visible:ring-0 disabled:bg-disabled/12',
        outlined:
          'border-primary/50 text-primary border bg-white ripple focus-visible:ring-0 disabled:border-disabled/12',
        text: 'text-primary bg-white ripple focus-visible:ring-0',
      },
      size: {
        small: 'py-1 px-2.5 text-sm',
        medium: 'py-1.5 px-4 text-md',
        large: 'py-2 px-5.5 text-lg',
      },
      color: {
        primary: '',
        secondary: '',
        error: '',
        warning: '',
        info: '',
        success: '',
        inherit: '',
      },
    },
    compoundVariants: compoundVariants,
    defaultVariants: {
      variant: 'contained',
      size: 'medium',
      color: 'primary',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  label?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'contained',
      size = 'medium',
      color = 'primary',
      asChild = false,
      label = 'BUTTON',
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        data-color={color}
        className={cn(buttonVariants({ variant, color, size }), className)}
        ref={ref}
        {...props}
      >
        {label || children}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
