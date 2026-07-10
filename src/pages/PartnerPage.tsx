import { ArrowRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CoupleCircles } from '@/components/CoupleCircles';
import { ScreenBackground } from '@/components/ScreenBackground';
import { StepIndicator } from '@/components/StepIndicator';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function PartnerPage() {
  const navigate = useNavigate();
  // paired=false: aguardando o par; paired=true: casal confirmado (A & J)
  const [paired, setPaired] = useState(false);

  return (
    <ScreenBackground variant="top" className="px-6 pt-11">
      <StepIndicator step={2} total={3} />
      <h1 className="mt-2.5 text-center font-display text-[30px] italic text-brand-ink">
        Venha ser a dois
      </h1>
      <p className="mb-8 mt-1.5 px-2.5 text-center font-body text-[13px] leading-[19px] text-brand-muted">
        {paired ? 'Prontinho! Vocês agora são a dois' : 'Estamos aguardando o seu par confirmar…'}
      </p>

      <div className="flex flex-col items-center rounded-card bg-brand-blush p-8">
        <button
          type="button"
          onClick={() => setPaired((p) => !p)}
          aria-label="Simular par entrando"
        >
          <CoupleCircles a="A" b={paired ? 'J' : ''} size={100} />
        </button>

        <div className="mt-6 flex items-center gap-2">
          <span
            className={cn('h-2 w-2 rounded-full', paired ? 'bg-primary' : 'bg-brand-muted')}
          />
          <span className="font-body text-[13px] text-brand-muted">
            {paired ? 'Par conectado' : 'Aguardando conexão'}
          </span>
        </div>

        {!paired ? (
          <button
            type="button"
            onClick={() => setPaired(true)}
            className="mt-4 flex items-center gap-1.5 font-body text-[13px] font-medium text-primary"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reenviar código
          </button>
        ) : null}
      </div>

      <Button size="full" className="mt-8" disabled={!paired} onClick={() => navigate('/perfil')}>
        Entrar
        <ArrowRight className="h-4 w-4" />
      </Button>

      {!paired ? (
        <p className="mt-4 text-center font-body text-[13px] text-brand-muted">
          Toque nos círculos para simular o par entrando
        </p>
      ) : null}
    </ScreenBackground>
  );
}
