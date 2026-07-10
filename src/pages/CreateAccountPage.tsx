import { ArrowRight, ChevronLeft, Lock, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FormField } from '@/components/FormField';
import { ScreenBackground } from '@/components/ScreenBackground';
import { Button } from '@/components/ui/button';

type FormState = {
  nome: string;
  sobrenome: string;
  email: string;
  telefone: string;
  genero: string;
  nascimento: string;
  senha: string;
  confirmar: string;
};

const initialForm: FormState = {
  nome: '',
  sobrenome: '',
  email: '',
  telefone: '',
  genero: '',
  nascimento: '',
  senha: '',
  confirmar: '',
};

export function CreateAccountPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialForm);

  const set = (key: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <ScreenBackground variant="corners">
      <div className="px-4 pt-1.5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blush"
        >
          <ChevronLeft className="h-[22px] w-[22px] text-brand-ink" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-11">
        <p className="mt-1.5 font-body text-[11px] font-semibold tracking-eyebrow text-brand-crimson">
          NOVA CONTA
        </p>
        <h1 className="mt-1 font-display text-[30px] italic text-brand-ink">Criar conta</h1>
        <p className="mb-6 font-body text-[13px] text-brand-muted">
          Preencha seus dados para começar
        </p>

        <div className="rounded-card bg-brand-blush p-6">
          <div className="flex gap-2.5">
            <FormField label="Nome" placeholder="Ana" value={form.nome} onChange={set('nome')} className="flex-1" />
            <FormField
              label="Sobrenome"
              placeholder="Silva"
              value={form.sobrenome}
              onChange={set('sobrenome')}
              className="flex-1"
            />
          </div>

          <FormField
            label="Email"
            icon={Mail}
            placeholder="seu@email.com"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
          />

          <FormField
            label="Telefone"
            icon={Phone}
            placeholder="(00) 00000-0000"
            inputMode="tel"
            autoComplete="tel"
            value={form.telefone}
            onChange={set('telefone')}
          />

          <div className="flex gap-2.5">
            <FormField
              label="Gênero"
              placeholder="Selecione"
              value={form.genero}
              onChange={set('genero')}
              className="flex-1"
            />
            <FormField
              label="Nascimento"
              placeholder="DD/MM/AAAA"
              inputMode="numeric"
              value={form.nascimento}
              onChange={set('nascimento')}
              className="flex-1"
            />
          </div>

          <FormField label="Senha" icon={Lock} placeholder="••••••••" secure value={form.senha} onChange={set('senha')} />
          <FormField
            label="Confirmar senha"
            icon={Lock}
            placeholder="••••••••"
            secure
            value={form.confirmar}
            onChange={set('confirmar')}
          />

          <Button size="full" className="mt-2.5" onClick={() => navigate('/enviar-codigo')}>
            Criar conta
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </ScreenBackground>
  );
}
