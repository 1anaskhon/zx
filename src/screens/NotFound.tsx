import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { useI18n } from '../i18n';

export function NotFound() {
  const { t } = useI18n();
  return (
    <div className="app-backdrop flex min-h-dvh flex-col items-center justify-center px-4">
      <Card tone="raised" className="w-full max-w-md text-center">
        <p className="text-5xl font-extrabold text-primary">404</p>
        <h1 className="mt-2 text-xl font-extrabold text-ink">{t.common.notFoundTitle}</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.common.notFoundText}</p>
        <Button fullWidth size="lg" className="mt-4" onClick={() => (window.location.href = '/')}>
          <Icon name="chevronLeft" size={18} />
          {t.common.goHome}
        </Button>
      </Card>
    </div>
  );
}