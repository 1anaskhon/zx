import { useId, useRef } from 'react';
import { useI18n } from '../../i18n';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';

export interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  readOnly?: boolean;
  className?: string;
}

/** Monospace editor used by the fix-code and write-code exercises. */
export function CodeEditor({ value, onChange, readOnly = false, className }: CodeEditorProps) {
  const { t } = useI18n();
  const id = useId();
  const ref = useRef<HTMLTextAreaElement>(null);
  const lineCount = value.split('\n').length;

  const insertIndent = () => {
    const el = ref.current;
    if (!el || readOnly) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    onChange(`${value.slice(0, start)}    ${value.slice(end)}`);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + 4, start + 4);
    });
  };

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-bold text-ink-soft">
          {t.lesson.editorLabel}
        </label>
        {readOnly ? null : (
          <Button variant="ghost" size="sm" onClick={insertIndent} aria-label={t.lesson.indentAria} className="-mr-2">
            {t.lesson.indent}
          </Button>
        )}
      </div>
      <textarea
        ref={ref}
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        readOnly={readOnly}
        rows={Math.min(Math.max(lineCount + 1, 3), 12)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        style={{ tabSize: 4 }}
        className={cn(
          'block w-full resize-y rounded-2xl border-2 border-line bg-surface px-4 py-3 font-mono text-[0.95rem] leading-relaxed text-ink',
          'placeholder:text-muted focus:border-primary',
          readOnly && 'opacity-80',
        )}
      />
    </div>
  );
}
