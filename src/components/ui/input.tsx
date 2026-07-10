import * as React from 'react';

import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          'h-[50px] w-full bg-transparent font-body text-[15px] text-brand-ink outline-none placeholder:text-brand-muted',
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = 'Input';
