import { useEffect, useId, useRef, type ReactNode } from 'react';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from './Button';
import { Icon } from './Icon';

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Optional decorative band rendered above the title (patterns, etc.). */
  topSlot?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/**
 * Bottom sheet on phones, centred dialog on larger screens.
 * Built on the native <dialog> element, so focus trapping, Esc-to-close and
 * the inert background come from the browser.
 */
export function Sheet({ open, onClose, title, topSlot, children, footer, className }: SheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { t } = useI18n();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = previousOverflow;
        if (dialog.open) dialog.close();
      };
    }

    if (dialog.open) dialog.close();
    return undefined;
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="sw-sheet"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // A click on the backdrop targets the <dialog> itself, not the panel.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={cn('sw-sheet-panel liquid-glass', className)}>
        {topSlot}
        <div className="flex items-start justify-between gap-3 px-5 pt-3 pb-1">
          <div className="min-w-0">
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-line sm:hidden" aria-hidden="true" />
            <h2 id={titleId} className="text-lg font-extrabold tracking-tight text-ink">
              {title}
            </h2>
          </div>
          <Button variant="icon" size="sm" onClick={onClose} aria-label={t.common.close} className="-mt-1">
            <Icon name="close" size={18} />
          </Button>
        </div>
        <div className="px-5 pt-2 pb-5">{children}</div>
        {footer ? <div className="border-t border-line px-5 py-3">{footer}</div> : null}
      </div>
    </dialog>
  );
}
