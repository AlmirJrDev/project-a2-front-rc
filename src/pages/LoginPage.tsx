import { ArrowRight, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { FormField } from '@/components/FormField';
import { ScreenBackground } from '@/components/ScreenBackground';
import { Wordmark } from '@/components/Wordmark';
import { Button } from '@/components/ui/button';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <ScreenBackground variant="corners" className="justify-center px-6">
      <div className="rounded-card bg-brand-blush p-6 pt-8">
        <p className="text-center font-body text-[11px] font-semibold tracking-eyebrow text-brand-crimson">
          SEJA BEM-VINDO
        </p>
        <Wordmark className="mt-1.5" />
        <p className="mb-6 mt-1 text-center font-body text-[13px] leading-[19px] text-brand-muted">
          Entre para continuar a história de vocês
        </p>

        <div>
          <FormField
            label="Email"
            icon={Mail}
            placeholder="seu@email.com"
            value={email}
            onChange={setEmail}
            type="email"
            inputMode="email"
            autoComplete="email"
          />
          <FormField
            label="Senha"
            icon={Lock}
            placeholder="••••••••"
            value={senha}
            onChange={setSenha}
            secure
            autoComplete="current-password"
          />

          <div className="mb-4 flex justify-end">
            <button type="button" className="font-body text-[13px] font-medium text-primary">
              Esqueceu a senha?
            </button>
          </div>

          <Button size="full" className="mt-1" onClick={() => navigate('/enviar-codigo')}>
            Entrar
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-6 flex justify-center font-body text-[13px]">
        <span className="text-brand-muted">Ainda não tem cadastro?&nbsp;</span>
        <Link to="/criar-conta" className="font-medium text-primary">
          Faça o seu aqui
        </Link>
      </div>
    </ScreenBackground>
  );
}
