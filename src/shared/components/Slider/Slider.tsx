'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import styles from './Slider.module.css';

// 🎨 스타일 variant 정의
const sliderTrackVariants = cva('rounded-full', {
  variants: {
    variant: {
      continuous: '',
      marks: '',
      range: '',
    },
    size: {
      small: 'h-0.5',
      medium: 'h-1',
    },
    color: {
      primary: 'bg-primary/30',
      secondary: 'bg-secondary/30',
      warning: 'bg-warning/30',
    },
  },
  defaultVariants: {
    variant: 'continuous',
    size: 'medium',
    color: 'primary',
  },
});

const sliderRangeVariants = cva('rounded-full', {
  variants: {
    variant: {
      continuous: '',
      marks: '',
      range: '',
    },
    size: {
      small: 'h-0.5',
      medium: 'h-1',
    },
    color: {
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      warning: 'bg-warning',
    },
  },
  compoundVariants: [
    // 🩵 default + color 조합
    {
      variant: 'continuous',
      color: 'primary',
      class: '',
    },
  ],
  defaultVariants: {
    variant: 'continuous',
    size: 'medium',
    color: 'primary',
  },
});

const sliderThumbVariants = cva('rounded-full transition-colors', {
  variants: {
    size: {
      small: 'h-4 w-4',
      medium: 'h-5 w-5',
    },
    color: {
      primary: 'bg-primary',
      secondary: 'bg-secondary',
      warning: 'bg-warning',
    },
  },
  defaultVariants: {
    size: 'medium',
    color: 'primary',
  },
});

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    VariantProps<
      | typeof sliderTrackVariants
      | typeof sliderRangeVariants
      | typeof sliderThumbVariants
    > {
  variant: 'continuous' | 'marks' | 'range';
  size: 'small' | 'medium';
  color: 'primary' | 'secondary' | 'warning';
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(
  (
    {
      className,
      variant = 'continuous',
      size = 'medium',
      color = 'primary',
      min = 0,
      max = 80,
      disabled = false,
      ...props
    },
    ref
  ) => {
    return (
      <SliderPrimitive.Root
        disabled={disabled}
        ref={ref}
        className={cn(styles.slider, className)}
        {...props}
      >
        {/* 트랙 (전체 선) */}
        <SliderPrimitive.Track
          data-disabled={disabled}
          className={cn(
            styles.track,
            sliderTrackVariants({ variant, size, color })
          )}
        >
          {/* 진행된 구간 */}
          <SliderPrimitive.Range
            data-disabled={disabled}
            className={cn(
              styles.range,
              sliderRangeVariants({ variant, size, color })
            )}
          />
        </SliderPrimitive.Track>

        {/* 썸(핸들) */}
        <SliderPrimitive.Thumb
          data-color={color}
          data-size={size}
          data-disabled={disabled}
          className={cn(styles.thumb, sliderThumbVariants({ size, color }))}
        />
      </SliderPrimitive.Root>
    );
  }
);

Slider.displayName = 'Slider';
export {
  Slider,
  sliderTrackVariants,
  sliderRangeVariants,
  sliderThumbVariants,
};
