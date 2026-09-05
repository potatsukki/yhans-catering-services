import type { ReactNode } from 'react';

export type CtaBandProps = {
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly actions: ReactNode;
  readonly className?: string;
};

export function CtaBand({ title, description, actions, className = '' }: CtaBandProps) {
  return (
    <section className={`overflow-hidden border-y border-gold-500/30 bg-burgundy-900 text-cream-50 ${className}`}>
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10 lg:py-20">
        <div className="max-w-xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">{title}</h2>
          {description ? <p className="mt-2 text-sm leading-6 text-cream-100 sm:text-base">{description}</p> : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{actions}</div>
      </div>
    </section>
  );
}
