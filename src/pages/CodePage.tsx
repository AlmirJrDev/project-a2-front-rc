import { ArrowRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CodeInput } from '@/components/CodeInput';
import { ScreenBackground } from '@/components/ScreenBackground';
import { StepIndicator } from '@/components/StepIndicator';
import { Button } from '@/components/ui/button';

const LENGTH = 8;

export function CodePage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const complete = code.length === LENGTH;

  return (
    <ScreenBackground variant="top" className="px-6 pt-11">
      <StepIndicator step={1} total={3} />
      <h1 className="mt-2.5 text-center font-display text-[30px] italic text-brand-ink">
        Venha ser a dois
      </h1>
      <p className="mb-8 mt-1.5 px-2.5 text-center font-body text-[13px] leading-[19px] text-brand-muted">
        Digite o código que o seu par compartilhou com você
      </p>

      <div className="rounded-card bg-brand-blush p-6">
        <p className="mb-4 font-body text-[13px] font-medium text-brand-ink">Código</p>
        <CodeInput length={LENGTH} value={code} onChange={setCode} />
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <Button size="full" disabled={!complete} onClick={() => navigate('/par')}>
          Enviar
          <ArrowRight className="h-4 w-4" />
        </Button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-1 font-body text-[13px] font-medium text-primary"
        >
          <ChevronLeft className="h-4 w-4" />
          Voltar
        </button>
      </div>
    </ScreenBackground>
  );
}
