import type { ReactNode } from 'react';
import { BrandMark } from './BrandMark';
import { Button } from './Button';
import { Icon } from './Icon';

export interface TopBarProps {
  title: string;
  /** Show the brand lockup on the left (used on top-level tabs). */
  showBrand?: boolean;
  /** Show a back button on the left instead of the brand. */
  onBack?: () => void;
  backLabel?: string;
  /** Right-aligned controls (theme toggle, settings, …). */
  children?: ReactNode;
}

/** Sticky top bar with an h1 title and right-aligned actions. */
export function TopBar({ title, showBrand = false, onBack, backLabel, children }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 liquid-glass border-x-0 border-t-0 border-b border-line/40">
      <div className="mx-auto flex h-16 w-full max-w-2xl items-center gap-2 px-4">
        {onBack ? (
          <Button variant="icon" size="md" onClick={onBack} aria-label={backLabel} title={backLabel}>
            <Icon name="chevronLeft" size={20} />
          </Button>
        ) : null}
        {showBrand ? <BrandMark size={36} className="rounded-xl" /> : null}
        <div className="min-w-0 flex-1">
          {showBrand ? (
            <p className="text-[0.65rem] leading-none font-extrabold tracking-[0.18em] text-muted uppercase">
              Swallow
            </p>
          ) : null}
          <h1
            className={
              showBrand
                ? 'truncate text-lg leading-tight font-extrabold tracking-tight text-ink'
                : 'truncate text-lg font-extrabold tracking-tight text-ink'
            }
          >
            {title}
          </h1>
        </div>
        {children ? <div className="flex shrink-0 items-center gap-2">{children}</div> : null}
      </div>
    </header>
  );
}
