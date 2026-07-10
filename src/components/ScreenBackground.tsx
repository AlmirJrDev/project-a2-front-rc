import * as React from 'react';

import { cn } from '@/lib/utils';

type ScreenBackgroundProps = {
  children: React.ReactNode;
  variant?: 'corners' | 'top';
  className?: string;
};

/**
 * Moldura branca com os círculos decorativos carmim/rosa que aparecem
 * no design. Centraliza o conteúdo numa largura mobile em qualquer tela.
 */
export function ScreenBackground({
  children,
  variant = 'corners',
  className,
}: ScreenBackgroundProps) {
  return (
    <div className="flex min-h-dvh justify-center bg-brand-blush/40 sm:items-center sm:py-6">
      <div className="relative w-full max-w-[440px] animate-slide-in overflow-hidden bg-white sm:min-h-[780px] sm:rounded-[36px] sm:shadow-xl">
        {variant === 'corners' ? (
          <>
            <span className="pointer-events-none absolute -left-[30px] -top-10 h-[150px] w-[150px] rounded-full bg-brand-crimson" />
            <span className="pointer-events-none absolute -bottom-[70px] -right-[50px] h-[200px] w-[200px] rounded-full bg-brand-rose-light" />
            <span className="pointer-events-none absolute -right-[30px] bottom-5 h-[120px] w-[120px] rounded-full bg-brand-crimson" />
          </>
        ) : (
          <>
            <span className="pointer-events-none absolute -top-20 left-[20%] h-[200px] w-[200px] rounded-full bg-brand-rose-light" />
            <span className="pointer-events-none absolute -top-[50px] right-[20%] h-[150px] w-[150px] rounded-full bg-brand-crimson" />
          </>
        )}

        <div className={cn('relative flex min-h-dvh flex-col sm:min-h-[780px]', className)}>
          {children}
        </div>
      </div>
    </div>
  );
}
