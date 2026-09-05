import { Icon } from './Icon';

type CarouselControlsProps = {
  readonly label: string;
  readonly railId: string;
  readonly count: number;
  readonly currentIndex: number;
  readonly onNavigate: (index: number) => void;
};

export function CarouselControls({ label, railId, count, currentIndex, onNavigate }: CarouselControlsProps) {
  const buttonClass = 'flex min-h-11 min-w-11 items-center justify-center rounded-full border border-cream-300 text-burgundy-900 hover:bg-cream-200 disabled:cursor-default disabled:opacity-35';
  return (
    <div className="mt-4 lg:hidden">
      <div className="flex items-center justify-between gap-2">
        <button aria-label={`Previous ${label}`} aria-controls={railId} className={buttonClass} disabled={currentIndex === 0} onClick={() => onNavigate(currentIndex - 1)} type="button">
          <Icon className="rotate-180" name="chevronRight" size={18} />
        </button>
        <div className="flex flex-col items-center gap-2">
          <span aria-live="polite" aria-atomic="true" className="text-xs font-semibold text-ink-700">{currentIndex + 1} of {count}</span>
          <span aria-hidden="true" className="flex items-center gap-1">
            {Array.from({ length: count }, (_, index) => (
              <span className={`h-1.5 rounded-full ${index === currentIndex ? 'w-4 bg-burgundy-900' : 'w-1.5 bg-gold-600'}`} key={index} />
            ))}
          </span>
        </div>
        <button aria-label={`Next ${label}`} aria-controls={railId} className={buttonClass} disabled={currentIndex === count - 1} onClick={() => onNavigate(currentIndex + 1)} type="button">
          <Icon name="chevronRight" size={18} />
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-ink-700">Swipe or use the arrows to browse</p>
    </div>
  );
}
