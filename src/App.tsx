import { useState, useCallback, useEffect, useRef } from 'react';
import { ArrowLeft, BookOpen, ChevronRight, Map, Newspaper, Users, X } from 'lucide-react';
import { Header, ArchivePageId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MagicLawSection } from './components/MagicLawSection';
import { GazetteSection } from './components/GazetteSection';
import { CharacterSection } from './components/CharacterSection';
import { MapSection } from './components/MapSection';
import { useCustomImages } from './hooks/useCustomImages';
import { imperialAudio } from './audio/imperialAudio';

const BGM_VOLUME = 0.5;

const PAGE_CARDS: { id: ArchivePageId; label: string; Icon: typeof BookOpen }[] = [
  { id: 'gazette', label: '제국 관보', Icon: Newspaper },
  { id: 'laws', label: '마법 법전', Icon: BookOpen },
  { id: 'characters', label: '인물 기록', Icon: Users },
  { id: 'map', label: '지도', Icon: Map },
];

export default function App() {
  const [activePage, setActivePage] = useState<ArchivePageId>('gazette');
  const [showSecrets, setShowSecrets] = useState(false);
  const [isBgmOn, setIsBgmOn] = useState(true);
  const userTurnedOffRef = useRef(false);

  const {
    images,
    uploadImage,
    removeImage,
    errorMessage,
    clearError,
  } = useCustomImages();

  // Start Nocturne BGM at 50% volume by default; unlock immediately on first interaction if browser blocks autoplay
  useEffect(() => {
    imperialAudio.setVolume(BGM_VOLUME);
    imperialAudio.playBgm('nocturne');

    const unlockOnGesture = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-bgm-toggle="true"]')) {
        window.removeEventListener('pointerdown', unlockOnGesture);
        window.removeEventListener('keydown', unlockOnGesture);
        return;
      }
      if (userTurnedOffRef.current) return;
      imperialAudio.setVolume(BGM_VOLUME);
      imperialAudio.playBgm('nocturne');
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };

    window.addEventListener('pointerdown', unlockOnGesture);
    window.addEventListener('keydown', unlockOnGesture);

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      imperialAudio.stopBgm();
    };
  }, []);

  const handleToggleBgm = useCallback(() => {
    setIsBgmOn((prev) => {
      const next = !prev;
      if (next) {
        userTurnedOffRef.current = false;
        imperialAudio.setVolume(BGM_VOLUME);
        imperialAudio.playBgm('nocturne');
      } else {
        userTurnedOffRef.current = true;
        imperialAudio.stopBgm();
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((page: ArchivePageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1C1815]">
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        showSecrets={showSecrets}
        onToggleSecrets={() => setShowSecrets((prev) => !prev)}
        isBgmOn={isBgmOn}
        onToggleBgm={handleToggleBgm}
      />

      {errorMessage && (
        <div
          role="alert"
          className="fixed right-4 bottom-5 left-4 z-50 flex items-start justify-between gap-3 border border-[#7A1E24]/40 bg-[#FCF9F4] px-4 py-3 text-xs leading-relaxed text-[#581318] shadow-md md:left-auto md:max-w-md"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={clearError}
            className="shrink-0 text-[#7A1E24] hover:text-[#1C1815] cursor-pointer"
            aria-label="오류 안내 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <main>
        {/* Page 1 (Default Home): Hero + Page Directory + Imperial Gazette */}
        {activePage === 'gazette' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <GazetteSection
              showSecrets={showSecrets}
              onUnlockSecrets={() => setShowSecrets(true)}
              onCloseSecrets={() => setShowSecrets(false)}
              customImages={images}
              onUploadImage={uploadImage}
              onRemoveImage={removeImage}
            />
          </>
        )}

        {/* Secondary Pages with Return Bar */}
        {activePage !== 'gazette' && (
          <div className="border-b border-[#D7CEBE] bg-[#EFE9DE]/70">
            <div className="mx-auto max-w-5xl px-4 py-2.5 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => handleNavigate('gazette')}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-medium text-[#5A5148] hover:text-[#7A1E24] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>첫 페이지(제국 관보)로 돌아가기</span>
              </button>
            </div>
          </div>
        )}

        {activePage === 'laws' && (
          <MagicLawSection
            showSecrets={showSecrets}
            onUnlockSecrets={() => setShowSecrets(true)}
            onCloseSecrets={() => setShowSecrets(false)}
          />
        )}

        {activePage === 'characters' && (
          <CharacterSection
            showSecrets={showSecrets}
            onUnlockSecrets={() => setShowSecrets(true)}
            onCloseSecrets={() => setShowSecrets(false)}
            customImages={images}
          />
        )}

        {activePage === 'map' && (
          <MapSection
            showSecrets={showSecrets}
            onUnlockSecrets={() => setShowSecrets(true)}
            customImages={images}
            onUploadImage={uploadImage}
            onRemoveImage={removeImage}
          />
        )}

        {/* Cross-page navigation cards at the bottom of secondary pages */}
        {activePage !== 'gazette' && (
          <div className="border-t border-[#D7CEBE] bg-[#EFE9DE]/55 py-8">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <p className="mb-3 font-editorial text-sm font-semibold text-[#1C1815]">
                다른 페이지 이동
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {PAGE_CARDS.filter((item) => item.id !== activePage).map(
                  ({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavigate(id)}
                      className="group flex min-h-[68px] flex-col justify-between border border-[#C9BDA8] bg-[#FCF9F4] p-3 text-left transition-colors hover:border-[#7A1E24] hover:bg-[#FFFDF9] cursor-pointer sm:p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1E24]"
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon className="h-4 w-4 text-[#7A1E24]" aria-hidden="true" />
                        <ChevronRight
                          className="h-4 w-4 text-[#B5A892] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7A1E24]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2.5 font-editorial text-sm font-semibold text-[#1C1815] whitespace-nowrap">
                        {label}
                      </p>
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
