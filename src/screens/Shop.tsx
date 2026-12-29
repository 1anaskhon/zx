import { useState } from 'react';
import { MascotBubble, Qaldirgoch, type MascotState } from '../components/mascot';
import { AtlasBand, GirihBackdrop, IslimiCorner } from '../components/patterns/Patterns';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Icon } from '../components/ui/Icon';
import { Pill } from '../components/ui/Pill';
import { Sheet } from '../components/ui/Sheet';
import { SHOP_ITEMS, SHOP_SECTIONS, type ShopItem, type ShopItemKind } from '../content/shop';
import { useI18n } from '../i18n';
import { cn } from '../lib/cn';
import { buyItem, currentStreak, equipItem, unequipChapan, useProgress } from '../state/progress';

const SECTION_ICONS: Record<ShopItemKind, 'flame' | 'star' | 'shop'> = {
  streak: 'flame',
  doppi: 'star',
  chapan: 'shop',
};

const SHEET_FABRIC: Record<ShopItemKind, 'atlas' | 'adras' | 'lapis'> = {
  streak: 'lapis',
  doppi: 'adras',
  chapan: 'atlas',
};

function ItemMascot({
  item,
  state = 'happy',
  size,
  className,
}: {
  item: ShopItem;
  state?: MascotState;
  size: number;
  className?: string;
}) {
  return (
    <Qaldirgoch
      state={state}
      doppi={item.preview.doppi ?? 'chust'}
      chapan={item.preview.chapan ?? 'none'}
      size={size}
      className={className}
    />
  );
}

/**
 * Shop tab — Qaldirg‘och’s wardrobe and boosters.
 * Balance, purchases, ownership and the equipped look all come from the
 * progress store. Every bought do‘ppi or chapan stays in the wardrobe and is
 * worn by Qaldirg‘och across the app.
 */
export function Shop() {
  const { t, lang } = useI18n();
  const tanga = useProgress((s) => s.tanga);
  const ownedIds = useProgress((s) => s.owned);
  const equippedDoppi = useProgress((s) => s.equippedDoppi);
  const equippedChapan = useProgress((s) => s.equippedChapan);
  const freezes = useProgress((s) => s.freezes);
  const streak = useProgress((s) => currentStreak(s));
  const [preview, setPreview] = useState<ShopItem | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const previewName = preview ? preview.name[lang] : '';

  const isOwned = (item: ShopItem) => item.kind !== 'streak' && ownedIds.includes(item.id);
  const isEquipped = (item: ShopItem) => {
    if (item.kind === 'doppi') return item.preview.doppi === equippedDoppi;
    if (item.kind === 'chapan') return item.preview.chapan === equippedChapan;
    return false;
  };

  const openPreview = (item: ShopItem) => {
    setNotice(null);
    setPreview(item);
  };

  const closePreview = () => {
    setNotice(null);
    setPreview(null);
  };

  const handleBuy = (item: ShopItem) => {
    const result = buyItem(item.id);
    if (!result.ok) {
      if (result.reason === 'poor') setNotice(t.shop.notEnough(item.price - tanga));
      return;
    }
    setNotice(item.kind === 'streak' ? t.shop.freezeBought : t.shop.boughtNote(item.name[lang]));
  };

  const handleEquip = (item: ShopItem) => {
    if (equipItem(item.id)) setNotice(null);
  };

  const handleUnequip = () => {
    unequipChapan();
    setNotice(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <MascotBubble message={t.mascot.shop} state="happy" size={108} />

      {/* Balance */}
      <div>
        <Card tone="raised" className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold-100 text-gold-700 dark:bg-gold-800/60 dark:text-gold-300"
          >
            <Icon name="coin" size={26} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold tracking-wide text-muted uppercase">{t.shop.balanceLabel}</p>
            <p className="text-2xl leading-tight font-extrabold text-ink" aria-live="polite">
              {tanga}{' '}
              <span className="text-base font-bold text-ink-soft">{t.shop.balanceUnit}</span>
            </p>
          </div>
          <Pill tone="primary" icon={<span aria-hidden="true" className="text-melon"><Icon name="flame" size={12} /></span>}>
            <span className="sr-only">{t.profile.streak}: </span>
            {t.profile.streakValue(streak)}
          </Pill>
        </Card>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{t.shop.note}</p>
      </div>

      {/* Catalogue */}
      {SHOP_SECTIONS.map((kind) => {
        const items = SHOP_ITEMS.filter((item) => item.kind === kind);
        const isStreak = kind === 'streak';
        return (
          <section key={kind} aria-labelledby={`shop-${kind}`}>
            <div className="mb-3 flex items-center gap-2">
              <span aria-hidden="true" className="text-muted">
                <Icon name={SECTION_ICONS[kind]} size={18} />
              </span>
              <h2 id={`shop-${kind}`} className="text-lg font-extrabold tracking-tight text-ink">
                {t.shop.sections[kind]}
              </h2>
            </div>

            <ul className={cn('grid list-none gap-3 p-0', isStreak ? 'grid-cols-1' : 'grid-cols-2')}>
              {items.map((item) => {
                const name = item.name[lang];
                const owned = isOwned(item);
                const equipped = isEquipped(item);
                return (
                  <li key={item.id} className={isStreak ? '' : 'min-w-0'}>
                    <button
                      type="button"
                      onClick={() => openPreview(item)}
                      aria-haspopup="dialog"
                      aria-label={t.shop.itemAria(name, item.price)}
                      className={cn(
                        'group flex w-full cursor-pointer rounded-3xl border-2 border-line bg-surface text-left',
                        'transition-[border-color,transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-soft active:translate-y-0',
                        isStreak ? 'items-center gap-3 p-3' : 'flex-col overflow-hidden',
                      )}
                    >
                      {isStreak ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary"
                          >
                            <Icon name="sparkles" size={26} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-base leading-tight font-bold text-ink">{name}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
                              {item.description[lang]}
                            </span>
                            <span className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-extrabold text-ink">
                              <span className="inline-flex items-center gap-1.5">
                                <Icon name="coin" size={15} className="text-gold-600 dark:text-gold-400" />
                                {t.shop.itemMeta(item.price)}
                              </span>
                              {freezes > 0 ? (
                                <span className="text-xs font-bold text-ink-soft">{t.shop.freezeCount(freezes)}</span>
                              ) : null}
                            </span>
                          </span>
                        </>
                      ) : (
                        <>
                          <span
                            aria-hidden="true"
                            className="relative flex h-28 w-full items-center justify-center overflow-hidden bg-surface-2"
                          >
                            <span className="absolute -top-2 -right-3 size-16 text-primary/25">
                              <IslimiCorner corner="top-right" />
                            </span>
                            {equipped ? (
                              <span className="absolute top-2 left-2 z-10">
                                <Pill tone="melon" icon={<Icon name="check" size={11} strokeWidth={3} />}>
                                  {t.shop.equipped}
                                </Pill>
                              </span>
                            ) : item.owned ? (
                              <span className="absolute top-2 left-2 z-10">
                                <Pill tone="gold">{t.shop.defaultTag}</Pill>
                              </span>
                            ) : null}
                            <ItemMascot item={item} size={104} state={equipped ? 'greeting' : 'happy'} />
                          </span>
                          <span className="flex w-full flex-1 flex-col gap-1 p-3">
                            <span className="text-sm leading-tight font-bold text-ink">{name}</span>
                            <span className="mt-auto flex items-center gap-1.5 pt-1.5 text-xs font-bold text-ink-soft">
                              {equipped ? (
                                <span className="text-melon">{t.shop.equipped}</span>
                              ) : owned ? (
                                <Pill tone="primary">{t.shop.owned}</Pill>
                              ) : (
                                <>
                                  <Icon name="coin" size={14} className="text-gold-600 dark:text-gold-400" />
                                  {t.shop.itemMeta(item.price)}
                                </>
                              )}
                            </span>
                          </span>
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {/* Item preview sheet */}
      <Sheet
        open={preview !== null}
        onClose={closePreview}
        title={t.shop.previewTitle}
        topSlot={
          <div className="px-5 pt-5">
            <AtlasBand variant={preview ? SHEET_FABRIC[preview.kind] : 'atlas'} />
          </div>
        }
      >
        {preview ? (
          <div>
            <div className="relative flex h-60 items-center justify-center overflow-hidden rounded-3xl bg-surface-2">
              <div
                aria-hidden="true"
                className="absolute inset-0 text-primary/25 [mask-image:radial-gradient(ellipse_at_center,transparent_38%,black_100%)]"
              >
                <GirihBackdrop tile={44} />
              </div>
              <ItemMascot
                item={preview}
                state={preview.kind === 'streak' ? 'happy' : 'greeting'}
                size={200}
                className="relative"
              />
            </div>

            {preview.previewLine ? (
              <p className="mt-3 text-center text-sm leading-snug font-semibold text-ink-soft">
                {preview.previewLine[lang]}
              </p>
            ) : null}

            <div className="mt-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold tracking-tight text-ink">{previewName}</h3>
                <p className="mt-1 text-sm leading-snug text-ink-soft">{preview.description[lang]}</p>
              </div>
              {isOwned(preview) ? <Pill tone="melon">{t.shop.owned}</Pill> : null}
            </div>

            {preview.kind === 'streak' ? (
              <>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3">
                  <span className="text-sm font-bold text-ink-soft">{t.shop.priceLabel}</span>
                  <span className="flex items-center gap-1.5 text-base font-extrabold text-ink">
                    <Icon name="coin" size={18} className="text-gold-600 dark:text-gold-400" />
                    {t.shop.itemMeta(preview.price)}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-snug text-ink-soft">{t.shop.freezeCount(freezes)}</p>
                {tanga < preview.price ? (
                  <p className="mt-2 text-sm leading-snug font-semibold text-wrong">
                    {t.shop.notEnough(preview.price - tanga)}
                  </p>
                ) : null}
                <Button
                  fullWidth
                  size="lg"
                  className="mt-3"
                  disabled={tanga < preview.price}
                  onClick={() => handleBuy(preview)}
                  aria-label={t.shop.buyAria(previewName)}
                >
                  <Icon name="coin" size={18} />
                  {t.shop.buy}
                </Button>
              </>
            ) : !isOwned(preview) ? (
              <>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3">
                  <span className="text-sm font-bold text-ink-soft">{t.shop.priceLabel}</span>
                  <span className="flex items-center gap-1.5 text-base font-extrabold text-ink">
                    <Icon name="coin" size={18} className="text-gold-600 dark:text-gold-400" />
                    {t.shop.itemMeta(preview.price)}
                  </span>
                </div>
                {tanga < preview.price ? (
                  <p className="mt-2 text-sm leading-snug font-semibold text-wrong">
                    {t.shop.notEnough(preview.price - tanga)}
                  </p>
                ) : null}
                <Button
                  fullWidth
                  size="lg"
                  className="mt-3"
                  disabled={tanga < preview.price}
                  onClick={() => handleBuy(preview)}
                  aria-label={t.shop.buyAria(previewName)}
                >
                  <Icon name="coin" size={18} />
                  {t.shop.buy}
                </Button>
              </>
            ) : !isEquipped(preview) ? (
              <Button
                fullWidth
                size="lg"
                className="mt-3"
                onClick={() => handleEquip(preview)}
                aria-label={t.shop.equipAria(previewName)}
              >
                <Icon name="check" size={18} />
                {t.shop.equip}
              </Button>
            ) : preview.kind === 'chapan' ? (
              <Button variant="secondary" fullWidth size="lg" className="mt-3" onClick={handleUnequip}>
                {t.shop.unequip}
              </Button>
            ) : null}

            {notice ? (
              <p
                role="status"
                className="mt-3 rounded-2xl bg-melon-soft px-3.5 py-2.5 text-sm leading-snug font-bold text-melon"
              >
                {notice}
              </p>
            ) : null}

            <Button variant="secondary" fullWidth className="mt-2.5" onClick={closePreview}>
              {t.shop.previewClose}
            </Button>
          </div>
        ) : null}
      </Sheet>
    </div>
  );
}
