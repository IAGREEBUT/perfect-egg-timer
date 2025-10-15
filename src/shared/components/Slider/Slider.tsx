'use client';

import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import styles from './Slider.module.css';

// 🎨 스타일 variant 정의
const sliderTrackVariants = cva(
  'relative flex w-full touch-none select-none items-center',
  {
    variants: {
      variant: {
        continuous:
          'relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/50',
        marks: '',
        range: '',
      },
      size: {
        small: 'h-0.5',
        medium: 'h-1',
      },
      color: {
        primary: '',
        secondary: '',
        warning: '',
      },
    },
    compoundVariants: [
      // 🩵 default + color 조합
      {
        variant: 'continuous',
        color: 'primary',
        class: '[&>[data-track]]:bg-primary [&>[data-range]]:bg-primary/50',
      },
    ],
    defaultVariants: {
      variant: 'continuous',
      size: 'medium',
      color: 'primary',
    },
  }
);

const sliderRangeVariants = cva('absolute h-full', {
  variants: {
    variant: {
      continuous: 'absolute h-full bg-primary',
      marks: '',
      range: '',
    },
    size: {
      small: '',
      medium: '',
    },
    color: {
      primary: 'bg-primary',
      secondary: '',
      warning: '',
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

const sliderThumbVariants = cva(
  'rounded-full transition-colors disabled:!bg-gray-400',
  {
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
  }
);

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
      ...props
    },
    ref
  ) => {
    return (
      <SliderPrimitive.Root
        ref={ref}
        className={cn(
          'relative flex w-full touch-none select-none items-center',
          className
        )}
        {...props}
      >
        {/* 트랙 (전체 선) */}
        <SliderPrimitive.Track
          className={cn(sliderTrackVariants({ variant, size, color }))}
        >
          {/* 진행된 구간 */}
          <SliderPrimitive.Range
            className={cn(sliderRangeVariants({ variant, size, color }))}
          />
        </SliderPrimitive.Track>

        {/* 썸(핸들) */}
        <SliderPrimitive.Thumb
          data-color={color}
          data-size={size}
          className={cn(
            styles.thumb,
            sliderThumbVariants({ variant, size, color })
          )}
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
