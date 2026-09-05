import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

export function SectionLink({ href, children }: { readonly href: string; readonly children: ReactNode }) {
  return (
    <Link className="section-link inline-flex min-h-11 shrink-0 items-center gap-2 self-start text-sm font-semibold !text-burgundy-900 underline decoration-cream-300 underline-offset-4 hover:decoration-burgundy-900" to={href}>
      {children}<Icon name="arrowRight" size={18} />
    </Link>
  );
}
