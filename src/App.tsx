import { useEffect, useState } from 'react';
import { Button } from './components/ui/Button';
import { Icon } from './components/ui/Icon';
import { TabBar, type TabId } from './components/ui/TabBar';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { TopBar } from './components/ui/TopBar';
import type { Exercise } from './engine/types';
import { htmlLang, useI18n } from './i18n';
import { Learn } from './screens/Learn';
import { LessonPlayer } from './screens/LessonPlayer';
import { Onboarding } from './screens/Onboarding';
import { Practice } from './screens/Practice';
import { NotFound } from './screens/NotFound';
import { Profile } from './screens/Profile';
import { Settings } from './screens/Settings';
import { Shop } from './screens/Shop';
import { useAppState } from './state/store';
import { useApplyTheme } from './state/theme';

export default function App() {
  useApplyTheme();

  const onboarded = useAppState((s) => s.onboarded);
  const language = useAppState((s) => s.language);

  useEffect(() => {
    document.documentElement.lang = htmlLang(language);
    document.title = useDocumentTitle(language);
  }, [language]);

  if (window.location.pathname !== '/' && window.location.pathname !== '') {
    return <NotFound />;
  }
  return onboarded ? <AppShell /> : <Onboarding />;
}

/* Title is kept here (not in i18n) so dictionaries only hold visible UI strings. */
function useDocumentTitle(_language: string): string {
  return 'Swallow — Qaldirg‘och';
}

/** Main app shell: top bar, the active tab, the bottom tab bar and the Settings overlay. */
function AppShell() {
  const { t } = useI18n();
  const [tab, setTab] = useState<TabId>('learn');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [practiceExercises, setPracticeExercises] = useState<Exercise[] | null>(null);

  const openLesson = (id: string) => {
    setLessonId(id);
    window.scrollTo({ top: 0 });
  };

  const closeLesson = () => {
    setLessonId(null);
    window.scrollTo({ top: 0 });
  };

  if (practiceExercises !== null) {
    return (
      <LessonPlayer
        key="practice"
        practice={practiceExercises}
        onOpenLesson={openLesson}
        onExit={() => {
          setPracticeExercises(null);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  if (lessonId !== null) {
    return (
      <LessonPlayer
        key={lessonId}
        lessonId={lessonId}
        onOpenLesson={openLesson}
        onExit={closeLesson}
      />
    );
  }

  const selectTab = (next: TabId) => {
    setSettingsOpen(false);
    setTab(next);
    window.scrollTo({ top: 0 });
  };

  const openSettings = () => {
    setSettingsOpen(true);
    window.scrollTo({ top: 0 });
  };

  const closeSettings = () => {
    setSettingsOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="app-backdrop min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-surface focus:px-4 focus:py-2 focus:font-bold focus:text-primary focus:shadow-lift"
      >
        {t.common.skipToContent}
      </a>

      <TopBar
        title={settingsOpen ? t.settings.title : t.tabs[tab]}
        showBrand={!settingsOpen}
        onBack={settingsOpen ? closeSettings : undefined}
        backLabel={t.settings.backLabel}
      >
        <ThemeToggle />
        {!settingsOpen ? (
          <Button
            variant="icon"
            size="md"
            onClick={openSettings}
            aria-label={t.common.openSettings}
            title={t.common.openSettings}
          >
            <Icon name="settings" size={20} />
          </Button>
        ) : null}
      </TopBar>

      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-2xl px-4 pt-5 pb-32 focus:outline-none">
        {settingsOpen ? (
          <Settings onBack={closeSettings} />
        ) : tab === 'learn' ? (
          <Learn onOpenLesson={openLesson} />
        ) : tab === 'practice' ? (
          <Practice
            onStartPractice={(exercises) => {
              setPracticeExercises(exercises);
              window.scrollTo({ top: 0 });
            }}
          />
        ) : tab === 'shop' ? (
          <Shop />
        ) : (
          <Profile onOpenSettings={openSettings} />
        )}
      </main>

      {settingsOpen ? null : <TabBar active={tab} onChange={selectTab} />}
    </div>
  );
}
