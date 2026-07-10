import * as React from 'react';

import { cn } from '@/lib/utils';

type CodeInputProps = {
  length?: number;
  value?: string;
  onChange: (value: string) => void;
};

/**
 * Campo de código dividido em quadrados (auto-avança ao digitar,
 * distribui texto colado e volta com Backspace).
 */
export function CodeInput({ length = 8, value = '', onChange }: CodeInputProps) {
  const refs = React.useRef<Array<HTMLInputElement | null>>([]);
  const chars = value.split('').slice(0, length);

  const setCharAt = (index: number, char: string) => {
    const arr = value.split('');
    arr[index] = char;
    onChange(arr.join('').slice(0, length));
  };

  const handleChange = (index: number, text: string) => {
    const clean = text.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
    if (clean.length === 0) {
      setCharAt(index, '');
      return;
    }
    if (clean.length > 1) {
      const combined = (value.slice(0, index) + clean).slice(0, length);
      onChange(combined);
      const nextIndex = Math.min(combined.length, length - 1);
      refs.current[nextIndex]?.focus();
      return;
    }
    setCharAt(index, clean);
    if (index < length - 1) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !chars[index] && index > 0) {
      e.preventDefault();
      refs.current[index - 1]?.focus();
      setCharAt(index - 1, '');
    }
  };

  return (
    <div className="flex justify-between gap-1.5">
      {Array.from({ length }).map((_, i) => {
        const filled = Boolean(chars[i]);
        return (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={chars[i] ?? ''}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            maxLength={1}
            inputMode="text"
            autoCapitalize="characters"
            aria-label={`Dígito ${i + 1}`}
            className={cn(
              'aspect-[0.82/1] w-full max-w-[40px] rounded-sm border text-center font-body text-[18px] font-semibold text-brand-ink outline-none transition-colors focus:border-primary',
              filled ? 'border-primary bg-white' : 'border-brand-line bg-brand-input-bg',
            )}
          />
        );
      })}
    </div>
  );
}
