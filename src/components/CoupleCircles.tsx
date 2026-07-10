import { cn } from '@/lib/utils';

type CoupleCirclesProps = {
  a?: string;
  b?: string;
  size?: number;
  single?: boolean;
  className?: string;
};

/**
 * Elemento-assinatura do "A dois": dois círculos sobrepostos que
 * representam o casal. Cada círculo mostra a inicial da pessoa.
 * `single` mostra só o primeiro (antes do parceiro entrar).
 */
export function CoupleCircles({
  a = 'A',
  b = 'J',
  size = 96,
  single = false,
  className,
}: CoupleCirclesProps) {
  const overlap = size * 0.42;
  const containerWidth = single ? size : size * 2 - overlap;
  const initialSize = size * 0.34;

  const circleBase =
    'absolute flex items-center justify-center rounded-full border-[3px] border-white';

  return (
    <div
      className={cn('relative mx-auto', className)}
      style={{ width: containerWidth, height: size }}
    >
      <div
        className={cn(circleBase, 'bg-brand-crimson')}
        style={{ width: size, height: size, left: 0, top: 0 }}
      >
        <span
          className="font-display italic text-white"
          style={{ fontSize: initialSize }}
        >
          {a}
        </span>
      </div>

      {!single ? (
        <div
          className={cn(circleBase, b ? 'bg-brand-rose' : 'bg-brand-rose-light')}
          style={{ width: size, height: size, left: size - overlap, top: 0 }}
        >
          {b ? (
            <span
              className="font-display italic text-white"
              style={{ fontSize: initialSize }}
            >
              {b}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
