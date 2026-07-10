import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-body text-[15px] font-semibold tracking-[0.02em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99]',
  {
    variants: {
      variant: {
        // Botão primário — rosa vivo com sombra suave (design original)
        primary:
          'h-[52px] px-5 bg-primary text-primary-foreground shadow-[0_6px_16px_-4px_hsl(var(--primary)/0.45)] hover:brightness-105',
        // Contorno — borda rosa, fundo transparente
        outline:
          'h-[52px] px-5 border-[1.5px] border-primary bg-transparent text-primary hover:bg-primary/5',
        // Link — texto rosa, sem caixa
        link: 'h-auto p-0 text-[13px] font-medium text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: '',
        full: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled ?? loading}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : children}
    </Comp>
  );
}

export { buttonVariants };
