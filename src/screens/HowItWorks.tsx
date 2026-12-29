import { MascotBubble } from '../components/mascot';
import { AtlasBand } from '../components/patterns/Patterns';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { useI18n } from '../i18n';

export interface HowItWorksProps {
  onBack: () => void;
}

export function HowItWorks({ onBack }: HowItWorksProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-4">
      <MascotBubble message={t.mascot.settings} state="happy" size={108} />
      <Card tone="raised">
        <h2 className="text-xl font-extrabold tracking-tight text-ink">{t.howItWorks.title}</h2>
        <ol className="mt-4 flex list-decimal flex-col gap-2.5 pl-5 text-[15px] leading-relaxed text-ink-soft">
          {t.howItWorks.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </Card>
      <AtlasBand variant="lapis" />
      <Button variant="secondary" size="lg" fullWidth onClick={onBack}>
        <Icon name="chevronLeft" size={20} />
        {t.howItWorks.back}
      </Button>
    </div>
  );
}