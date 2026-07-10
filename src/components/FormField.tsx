import { Eye, EyeOff, type LucideIcon } from 'lucide-react';
import * as React from 'react';

import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

type FormFieldProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
  secure?: boolean;
  type?: React.HTMLInputTypeAttribute;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  autoComplete?: string;
  autoCapitalize?: string;
  multiline?: boolean;
  className?: string;
};

export function FormField({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
  secure = false,
  type = 'text',
  inputMode,
  autoComplete,
  autoCapitalize,
  multiline = false,
  className,
}: FormFieldProps) {
  const [hidden, setHidden] = React.useState(secure);
  const [focused, setFocused] = React.useState(false);
  const fieldId = React.useId();

  const resolvedType = secure ? (hidden ? 'password' : 'text') : type;

  return (
    <div className={cn('mb-3.5', className)}>
      {label ? (
        <label
          htmlFor={fieldId}
          className="mb-[7px] block font-body text-[13px] font-medium text-brand-ink"
        >
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          'flex items-center gap-2.5 rounded-md border px-3.5 transition-colors',
          multiline ? 'h-24 items-start py-3' : 'h-[50px]',
          focused
            ? 'border-primary bg-white'
            : 'border-brand-line bg-brand-input-bg',
        )}
      >
        {Icon ? <Icon className="h-[18px] w-[18px] shrink-0 text-brand-muted" /> : null}

        {multiline ? (
          <textarea
            id={fieldId}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            className="h-full w-full resize-none bg-transparent font-body text-[15px] leading-[22px] text-brand-ink outline-none placeholder:text-brand-muted"
          />
        ) : (
          <Input
            id={fieldId}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            type={resolvedType}
            inputMode={inputMode}
            autoComplete={autoComplete}
            autoCapitalize={autoCapitalize}
          />
        )}

        {secure ? (
          <button
            type="button"
            onClick={() => setHidden((h) => !h)}
            aria-label={hidden ? 'Mostrar senha' : 'Ocultar senha'}
            className="shrink-0 text-brand-muted transition-colors hover:text-brand-ink"
          >
            {hidden ? <Eye className="h-[18px] w-[18px]" /> : <EyeOff className="h-[18px] w-[18px]" />}
          </button>
        ) : null}
      </div>
    </div>
  );
}
