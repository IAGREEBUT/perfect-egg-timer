import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import styles from './Button.module.css';

const buttonVariants = cva(
  'rounded-md transition-colors font-medium disabled:text-disabled/38',
  {
    variants: {
      variant: {
        contained: `${styles.shadow} bg-primary text-white hover:bg-[var(--color-primary-dark)] focus-visible:shadow-md disabled:bg-disabled/12`,
        outlined:
          'border-primary/50 text-primary border bg-white shadow-none disabled:border-disabled/12',
        text: 'text-primary bg-white shadow-none',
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
    compoundVariants: [
      {
        variant: 'contained',
        color: 'primary',
        class: 'bg-primary hover:bg-[var(--color-primary-dark)]',
      },
      {
        variant: 'contained',
        color: 'secondary',
        class: 'bg-secondary hover:bg-[var(--color-secondary-dark)]',
      },
      {
        variant: 'contained',
        color: 'error',
        class: 'bg-error hover:bg-[var(--color-error-dark)]',
      },
      {
        variant: 'contained',
        color: 'warning',
        class: 'bg-warning hover:bg-[var(--color-warning-dark)]',
      },
      {
        variant: 'contained',
        color: 'info',
        class: 'bg-info hover:bg-[var(--color-info-dark)]',
      },
      {
        variant: 'contained',
        color: 'success',
        class: 'bg-success hover:bg-[var(--color-success-dark)]',
      },
      {
        variant: 'contained',
        color: 'inherit',
        class:
          'bg-inherit text-[var(--color-black)] hover:bg-[var(--color-inherit-dark)]',
      },
      // outlined
      {
        variant: 'outlined',
        color: 'primary',
        class: 'border-primary/50 text-primary hover:bg-primary/4',
      },
      {
        variant: 'outlined',
        color: 'secondary',
        class: 'border-secondary/50 text-secondary hover:bg-secondary/4',
      },
      {
        variant: 'outlined',
        color: 'error',
        class: 'border-error/50 text-error hover:bg-error/4',
      },
      {
        variant: 'outlined',
        color: 'warning',
        class: 'border-warning/50 text-warning hover:bg-warning/4',
      },
      {
        variant: 'outlined',
        color: 'info',
        class: 'border-info/50 text-info hover:bg-info/4',
      },
      {
        variant: 'outlined',
        color: 'success',
        class: 'border-success/50 text-success hover:bg-success/4',
      },
      {
        variant: 'outlined',
        color: 'inherit',
        class: 'border-black text-black hover:bg-black/4',
      },
      // text
      {
        variant: 'text',
        color: 'primary',
        class: 'text-primary hover:bg-primary/4',
      },
      {
        variant: 'text',
        color: 'secondary',
        class: 'text-secondary hover:bg-secondary/4',
      },
      {
        variant: 'text',
        color: 'error',
        class: 'text-error hover:bg-error/4',
      },
      {
        variant: 'text',
        color: 'warning',
        class: 'text-warning hover:bg-warning/4',
      },
      {
        variant: 'text',
        color: 'info',
        class: 'text-info hover:bg-info/4',
      },
      {
        variant: 'text',
        color: 'success',
        class: 'text-success hover:bg-success/4',
      },
      {
        variant: 'text',
        color: 'inherit',
        class: 'text-black hover:bg-black/4',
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
        className={cn(
          styles.button,
          buttonVariants({ variant, color, size }),
          className
        )}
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
