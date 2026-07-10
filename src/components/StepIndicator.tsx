import { cn } from '@/lib/utils';

type StepIndicatorProps = {
  step: number;
  total?: number;
};

export function StepIndicator({ step, total = 3 }: StepIndicatorProps) {
  return (
    <div className="mb-2 flex flex-col items-center">
      <span className="mb-2 font-body text-[11px] font-semibold tracking-eyebrow text-primary">
        PASSO {step} DE {total}
      </span>
      <div className="flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={cn(
              'h-1 rounded-pill transition-all',
              i < step ? 'w-[22px] bg-primary' : 'w-2.5 bg-brand-blush-deep',
            )}
          />
        ))}
      </div>
    </div>
  );
}
