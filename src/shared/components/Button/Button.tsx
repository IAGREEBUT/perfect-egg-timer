import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import styles from './Button.module.css';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors  disabled:opacity-50 disabled:pointer-events-none ring-offset-background overflow-hidden',
  {
    variants: {
      variant: {
        contained: 'g-primary text-white',
        // contained: 'bg-primary text-white hover:bg-primary-dark',
        outlined:
          'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        text: 'hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        small: 'h-8 px-3 text-xs',
        medium: 'h-10 py-2 px-4',
        large: 'h-12 px-8 text-base',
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
    compoundVariants: [
      {
        variant: 'contained',
        color: 'primary',
        class: 'bg-primary text-white ripple focus-visible:ring-0',
      },
      {
        variant: 'contained',
        color: 'secondary',
        class: 'bg-secondary text-white ripple focus-visible:ring-0',
      },
      {
        variant: 'contained',
        color: 'error',
        class: 'bg-error text-white ripple focus-visible:ring-0',
      },
      {
        variant: 'contained',
        color: 'warning',
        class: 'bg-warning text-white ripple focus-visible:ring-0',
      },
      {
        variant: 'contained',
        color: 'info',
        class: 'bg-info text-white ripple focus-visible:ring-0',
      },
      {
        variant: 'contained',
        color: 'success',
        class: 'bg-success text-white ripple focus-visible:ring-0',
      },
    ],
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
