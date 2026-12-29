import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { PYTHON_UNIT_1, pick } from '../content';
import { useI18n } from '../i18n';
import { useAppState } from '../state/store';

export interface CertificateProps {
  onBack: () => void;
}

export function Certificate({ onBack }: CertificateProps) {
  const { t, lang } = useI18n();
  const courseId = useAppState((s) => s.courseId);
  const courseName = courseId === 'python' ? pick(PYTHON_UNIT_1.title, lang) : courseId;
  const date = new Date().toLocaleDateString();

  return (
    <div className="flex flex-col gap-4">
      <Card tone="raised" className="text-center">
        <p className="text-[0.68rem] font-extrabold tracking-[0.14em] text-muted uppercase">Swallow — Qaldirg‘och</p>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink">{t.profile.certificateTitle}</h2>
        <p className="mt-4 text-lg font-bold text-ink">{t.profile.guestName}</p>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.profile.certificateBody(courseName)}</p>
        <p className="mt-4 text-sm font-semibold text-muted">{date}</p>
      </Card>
      <div className="flex gap-2.5">
        <Button fullWidth size="lg" onClick={() => window.print()}>
          <Icon name="list" size={18} />
          {t.profile.printButton}
        </Button>
        <Button variant="secondary" fullWidth size="lg" onClick={onBack}>
          <Icon name="chevronLeft" size={18} />
          {t.howItWorks.back}
        </Button>
      </div>
    </div>
  );
}