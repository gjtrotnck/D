import { Lock, Unlock, Volume2, VolumeX } from 'lucide-react';

export type ArchivePageId = 'gazette' | 'laws' | 'characters' | 'map';

interface HeaderProps {
  activePage: ArchivePageId;
  onNavigate: (page: ArchivePageId) => void;
  showSecrets: boolean;
  onToggleSecrets: () => void;
  isBgmOn: boolean;
  onToggleBgm: () => void;
}

const NAV_ITEMS: { id: ArchivePageId; label: string }[] = [
  { id: 'gazette', label: '제국 관보' },
  { id: 'laws', label: '마법 법전' },
  { id: 'characters', label: '인물 기록' },
  { id: 'map', label: '지도' },
];

export function Header({
  activePage,
  onNavigate,
  showSecrets,
  onToggleSecrets,
  isBgmOn,
  onToggleBgm,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D7CEBE] bg-[#F7F3EC]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:px-8">
        {/* Left: Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('gazette')}
          className="font-editorial text-[15px] font-semibold tracking-tight text-[#1C1815] whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1E24] cursor-pointer"
        >
          발레시아 제국 연대기
        </button>

        {/* Center: Desktop single-line nav links */}
        <nav
          aria-label="주요 페이지 이동"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5A5148]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#7A1E24]'
                    : 'text-[#5A5148] hover:text-[#1C1815]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-px bg-[#7A1E24] transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Compact rounded-square BGM toggle + Secret Archive toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-bgm-toggle="true"
            onClick={onToggleBgm}
            aria-pressed={isBgmOn}
            aria-label={isBgmOn ? '배경음악 끄기' : '배경음악 켜기'}
            title={isBgmOn ? '밤의 야상곡 끄기' : '밤의 야상곡 켜기'}
            className={`inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1E24] sm:min-h-[32px] sm:px-2.5 ${
              isBgmOn
                ? 'border-[#8A6B3C] bg-[#FCF9F4] text-[#1C1815] hover:border-[#7A1E24]'
                : 'border-[#C9BDA8] bg-[#EFE9DE] text-[#6B6156] hover:border-[#1C1815] hover:text-[#1C1815]'
            }`}
          >
            {isBgmOn ? (
              <Volume2 className="h-3 w-3 text-[#7A1E24]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{isBgmOn ? 'BGM 켜짐' : 'BGM 꺼짐'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSecrets}
            className={`inline-flex min-h-[30px] items-center gap-1 rounded-sm px-2 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1E24] cursor-pointer sm:min-h-[32px] sm:px-2.5 ${
              showSecrets
                ? 'bg-[#7A1E24] text-[#FCF9F4] hover:bg-[#581318]'
                : 'border border-[#1C1815] bg-[#1C1815] text-[#FCF9F4] hover:bg-[#332C26]'
            }`}
          >
            {showSecrets ? (
              <Unlock className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Lock className="h-3 w-3" aria-hidden="true" />
            )}
            <span>{showSecrets ? '기밀 공개' : '기밀 열람'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
