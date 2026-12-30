import { useState } from 'react';
import { HairlineRule } from './ArchiveOrnaments';
import { ArchivePageId } from './Header';

interface FooterProps {
  hasCustomImages: boolean;
  onResetAllImages: () => void;
  onNavigate: (page: ArchivePageId) => void;
}

export function Footer({
  hasCustomImages,
  onResetAllImages,
  onNavigate,
}: FooterProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <footer className="bg-[#F7F3EC] pt-8 pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <HairlineRule className="mb-7" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-editorial text-base font-semibold text-[#1C1815]">
              발레시아 제국 연대기
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5A5148]">
              제국력 364년 · 수도 에델하펜 기록보관소 · 등록 이미지는 현재 브라우저에 저장됩니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A5148]">
            <button
              type="button"
              onClick={() => onNavigate('gazette')}
              className="hover:text-[#1C1815] cursor-pointer"
            >
              제국 관보
            </button>
            <button
              type="button"
              onClick={() => onNavigate('laws')}
              className="hover:text-[#1C1815] cursor-pointer"
            >
              마법 법전
            </button>
            <button
              type="button"
              onClick={() => onNavigate('characters')}
              className="hover:text-[#1C1815] cursor-pointer"
            >
              인물 기록
            </button>
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="hover:text-[#1C1815] cursor-pointer"
            >
              지도
            </button>

            {hasCustomImages && !confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-[#7A1E24] underline underline-offset-4 hover:text-[#581318] cursor-pointer"
              >
                이미지 초기화
              </button>
            )}

            {confirmReset && (
              <span className="inline-flex items-center gap-2">
                <span className="font-medium text-[#7A1E24]">초기화할까요?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetAllImages();
                    setConfirmReset(false);
                  }}
                  className="rounded-sm bg-[#7A1E24] px-2.5 py-1 text-[#FCF9F4] cursor-pointer"
                >
                  확인
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-sm border border-[#B5A892] px-2.5 py-1 text-[#1C1815] cursor-pointer"
                >
                  취소
                </button>
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
