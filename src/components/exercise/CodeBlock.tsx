import { cn } from '../../lib/cn';

export interface CodeBlockProps {
  code: string;
  /** Accessible label for the scrollable block. */
  label?: string;
  className?: string;
}

/** Read-only code surface. Dark lapis in both themes so code always reads the same way. */
export function CodeBlock({ code, label, className }: CodeBlockProps) {
  return (
    <pre
      tabIndex={0}
      aria-label={label}
      className={cn(
        'overflow-x-auto rounded-2xl border border-lapis-700 bg-lapis-900 px-4 py-3 font-mono text-[0.95rem] leading-relaxed text-cream-50',
        className,
      )}
    >
      <code>{code}</code>
    </pre>
  );
}
