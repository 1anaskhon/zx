import { useI18n } from '../../i18n';
import { actions } from '../../state/store';
import { useResolvedTheme } from '../../state/theme';
import { Button } from './Button';
import { Icon } from './Icon';

export interface ThemeToggleProps {
  className?: string;
}

/** One-tap switch between light and dark. The default "system" choice follows the device. */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { t } = useI18n();
  const resolved = useResolvedTheme();
  const next = resolved === 'dark' ? 'light' : 'dark';
  const label = next === 'dark' ? t.theme.switchToDark : t.theme.switchToLight;

  return (
    <Button
      variant="icon"
      size="md"
      className={className}
      aria-label={label}
      title={label}
      onClick={() => actions.setTheme(next)}
    >
      <Icon name={resolved === 'dark' ? 'sun' : 'moon'} size={20} />
    </Button>
  );
}
