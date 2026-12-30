import { useState } from 'react';
import { BookOpen, Users, Map, ArrowRight, ChevronRight } from 'lucide-react';
import { ASSETS } from '../data/loreData';
import { ArchivePageId } from './Header';

interface HeroSectionProps {
  onNavigate: (page: ArchivePageId) => void;
}

const DIRECTORY_ITEMS: {
  id: ArchivePageId;
  title: string;
  Icon: typeof BookOpen;
}[] = [
  {
    id: 'laws',
    title: '마법 법전',
    Icon: BookOpen,
  },
  {
    id: 'characters',
    title: '인물 기록',
    Icon: Users,
  },
  {
    id: 'map',
    title: '지도',
    Icon: Map,
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-[#D7CEBE] bg-[#F7F3EC]">
      {/* Compact mobile-first Hero Banner (title intentionally left blank per user request) */}
      <div className="relative h-[300px] w-full overflow-hidden bg-[#1E1A16] sm:h-[360px]">
        {!imgError ? (
          <img
            src={ASSETS.heroPalace}
            alt="석양이 드리운 발레시아 제국 황궁과 항구 수도 에델하펜의 전경"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#2B221C] via-[#1E1A16] to-[#3B191C]" />
        )}

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#18130F]/88 via-[#18130F]/35 to-[#18130F]/20"
          aria-hidden="true"
        />

        <div className="absolute inset-0 mx-auto flex max-w-5xl flex-col justify-end px-4 pb-6 sm:px-6 sm:pb-9 lg:px-8">
          <p className="font-editorial text-xs tracking-[0.18em] text-[#EFE6D6] sm:text-sm">
            발레시아 제국 공식 기록
          </p>
          <h1
            className="mt-2 font-editorial text-2xl font-semibold leading-[1.28] tracking-tight text-[#FCF9F4] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            제국의 빛이 가장 눈부신 순간,
            <br />
            완벽한 최후를 향한 설계도
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('characters')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm bg-[#7A1E24] px-4 py-2.5 text-xs font-medium text-[#FCF9F4] transition-colors hover:bg-[#581318] cursor-pointer whitespace-nowrap sm:text-sm sm:px-5"
            >
              <span>인물 문서 열람</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#E6DAC6]/70 bg-[#18130F]/40 px-4 py-2.5 text-xs font-medium text-[#FCF9F4] transition-colors hover:bg-[#FCF9F4]/15 cursor-pointer whitespace-nowrap sm:text-sm sm:px-5"
            >
              <span>지도 보기</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dedicated Page-Switching Directory directly beneath "지도 보기" */}
      <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="mb-3 flex items-baseline justify-between">
          <p className="font-editorial text-sm font-semibold text-[#1C1815]">
            기록보관소 페이지 이동
          </p>
          <span className="text-[11px] text-[#6B6156]">항목을 누르면 화면이 전환됩니다</span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {DIRECTORY_ITEMS.map(({ id, title, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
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
                {title}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
