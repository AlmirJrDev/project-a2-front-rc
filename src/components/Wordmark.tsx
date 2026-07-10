import { cn } from '@/lib/utils';

type WordmarkProps = {
  className?: string;
};

export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={cn(
        'block text-center font-display text-[40px] italic tracking-[0.01em] text-brand-ink',
        className,
      )}
    >
      A dois
    </span>
  );
}
