import { Check, RefreshCw, Send } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ScreenBackground } from '@/components/ScreenBackground';
import { StepIndicator } from '@/components/StepIndicator';
import { Button } from '@/components/ui/button';

// código do usuário (num app real viria do backend)
const MY_CODE = 'AD-8F2K';

export function SendCodePage() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);

  const share = async () => {
    setSent(true);
    const message = `Vem ser "a dois" comigo 💕 Meu código é ${MY_CODE}`;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ text: message });
      } catch {
        // usuário cancelou o compartilhamento
      }
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(message);
    }
  };

  return (
    <ScreenBackground variant="top" className="px-6 pt-11">
      <StepIndicator step={1} total={3} />
      <h1 className="mt-2.5 text-center font-display text-[30px] italic text-brand-ink">
        Venha ser a dois
      </h1>
      <p className="mb-8 mt-1.5 px-2.5 text-center font-body text-[13px] leading-[19px] text-brand-muted">
        Envie seu código para o seu par ou insira o código de quem te convidou
      </p>

      <div className="rounded-card bg-brand-blush p-6">
        <p className="text-center font-body text-[11px] font-semibold tracking-eyebrow text-brand-crimson">
          ENVIE SEU CÓDIGO
        </p>

        <div className="mx-auto my-4 w-fit rounded-md border border-brand-blush-deep bg-white px-7 py-3.5">
          <span className="font-display text-[24px] italic tracking-[0.15em] text-primary">
            {MY_CODE}
          </span>
        </div>

        <Button size="full" onClick={share}>
          {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
          {sent ? 'Enviado' : 'Enviar'}
        </Button>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-1.5 font-body text-[13px] font-medium text-primary"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reenviar código
        </button>
      </div>

      <div className="my-6 flex items-center gap-2.5">
        <span className="h-px flex-1 bg-brand-line" />
        <span className="font-body text-[13px] text-brand-muted">ou</span>
        <span className="h-px flex-1 bg-brand-line" />
      </div>

      <Button variant="outline" size="full" onClick={() => navigate('/codigo')}>
        Inserir código do parceiro
      </Button>
    </ScreenBackground>
  );
}
