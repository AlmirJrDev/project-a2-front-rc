import { Heart, Images, Phone } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { CoupleCircles } from '@/components/CoupleCircles';
import { FormField } from '@/components/FormField';
import { ScreenBackground } from '@/components/ScreenBackground';
import { StepIndicator } from '@/components/StepIndicator';
import { Button } from '@/components/ui/button';

export function ProfilePage() {
  const navigate = useNavigate();
  const [bio, setBio] = useState('');
  const [fone, setFone] = useState('');

  return (
    <ScreenBackground variant="top">
      <div className="flex-1 overflow-y-auto px-6 pb-11 pt-11">
        <StepIndicator step={3} total={3} />
        <h1 className="mt-2.5 text-center font-display text-[30px] italic text-brand-ink">
          Mostre vocês
        </h1>
        <p className="mt-1.5 text-center font-body text-[13px] text-brand-muted">
          Deixe o perfil de vocês pronto
        </p>

        <div className="my-6 flex flex-col items-center">
          <CoupleCircles a="A" b="J" size={78} />
          <p className="mt-4 font-display text-[24px] italic text-brand-crimson">A &amp; J</p>
        </div>

        <div className="rounded-card bg-brand-blush p-6">
          <FormField
            label="Bio"
            placeholder="Escreva um pouco sobre vocês…"
            value={bio}
            onChange={setBio}
            multiline
          />
          <FormField
            label="Fone"
            icon={Phone}
            placeholder="(00) 00000-0000"
            inputMode="tel"
            value={fone}
            onChange={setFone}
          />

          <button
            type="button"
            className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-md border-[1.5px] border-dashed border-brand-rose-light py-4 font-body text-[15px] font-semibold text-primary"
          >
            <Images className="h-5 w-5" />
            Adicionar fotos
          </button>
        </div>

        <Button
          size="full"
          className="mt-8"
          onClick={() => navigate('/login', { replace: true })}
        >
          <Heart className="h-4 w-4" />
          Concluir
        </Button>
      </div>
    </ScreenBackground>
  );
}
