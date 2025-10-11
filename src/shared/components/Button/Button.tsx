import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';
import styles from './Button.module.css';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md transition-colors disabled:pointer-events-none ring-offset-background overflow-hidden font-medium',
  {
    variants: {
      variant: {
        contained: 'bg-primary text-white ripple focus-visible:ring-0',
        outlined:
          'border-primary/50 text-primary border bg-white ripple focus-visible:ring-0',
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
    compoundVariants: [
      {
        variant: 'contained',
        color: 'primary',
        class: 'bg-primary',
      },
      {
        variant: 'contained',
        color: 'secondary',
        class: 'bg-secondary',
      },
      {
        variant: 'contained',
        color: 'error',
        class: 'bg-error',
      },
      {
        variant: 'contained',
        color: 'warning',
        class: 'bg-warning',
      },
      {
        variant: 'contained',
        color: 'info',
        class: 'bg-info',
      },
      {
        variant: 'contained',
        color: 'success',
        class: 'bg-success',
      },
      //outlined
      {
        variant: 'outlined',
        color: 'primary',
        class: 'border-primary/50 text-primary',
      },
      {
        variant: 'outlined',
        color: 'secondary',
        class: 'border-secondary/50 text-secondary',
      },
      {
        variant: 'outlined',
        color: 'error',
        class: 'border-error/50 text-error',
      },
      {
        variant: 'outlined',
        color: 'warning',
        class: 'border-warning/50 text-warning',
      },
      {
        variant: 'outlined',
        color: 'info',
        class: 'border-info/50 text-info',
      },
      {
        variant: 'outlined',
        color: 'success',
        class: 'border-success/50 text-success',
      },
      //text
      {
        variant: 'text',
        color: 'primary',
        class: 'text-primary',
      },
      {
        variant: 'text',
        color: 'secondary',
        class: 'text-secondary',
      },

      {
        variant: 'text',
        color: 'error',
        class: 'text-error',
      },

      {
        variant: 'text',
        color: 'warning',
        class: 'text-warning',
      },

      {
        variant: 'text',
        color: 'info',
        class: 'text-info',
      },

      {
        variant: 'text',
        color: 'success',
        class: 'text-success',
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
      disabled,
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
