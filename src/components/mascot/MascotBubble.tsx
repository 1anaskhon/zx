import { cn } from '../../lib/cn';
import { useMascotLook } from '../../state/progress';
import { Qaldirgoch, type MascotState } from './Qaldirgoch';
import type { ChapanStyleId, DoppiStyleId } from './styles';

export interface MascotBubbleProps {
  /** Short encouraging line shown in the speech bubble. */
  message: string;
  state?: MascotState;
  /** Defaults to the do‘ppi equipped in the shop. */
  doppi?: DoppiStyleId;
  /** Defaults to the chapan equipped in the shop. */
  chapan?: ChapanStyleId | 'none';
  /** Mascot height in px. */
  size?: number;
  /** 'row': mascot left, bubble right. 'column': bubble on top, mascot below. */
  layout?: 'row' | 'column';
  className?: string;
}

/** Small mascot with a speech bubble for short encouraging lines. */
export function MascotBubble({
  message,
  state = 'happy',
  doppi,
  chapan,
  size = 112,
  layout = 'row',
  className,
}: MascotBubbleProps) {
  const look = useMascotLook();
  const wornDoppi = doppi ?? look.doppi;
  const wornChapan = chapan ?? look.chapan;

  if (layout === 'column') {
    return (
      <div className={cn('flex flex-col items-center gap-1', className)}>
        <p className="relative max-w-xs rounded-3xl border-2 border-line bg-surface px-4 py-2.5 text-center text-sm leading-snug font-semibold text-ink shadow-soft">
          {message}
          <span
            aria-hidden="true"
            className="absolute -bottom-[9px] left-1/2 size-4 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-line bg-surface"
          />
        </p>
        <Qaldirgoch state={state} doppi={wornDoppi} chapan={wornChapan} size={size} float />
      </div>
    );
  }

  return (
    <div className={cn('flex items-end gap-1.5 sm:gap-3', className)}>
      <Qaldirgoch state={state} doppi={wornDoppi} chapan={wornChapan} size={size} float className="shrink-0" />
      <p className="relative mb-5 min-w-0 flex-1 rounded-3xl rounded-bl-md border-2 border-line bg-surface px-4 py-3 text-sm leading-snug font-semibold text-ink shadow-soft sm:text-[15px]">
        {message}
      </p>
    </div>
  );
}
