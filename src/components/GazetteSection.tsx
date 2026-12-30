import React, { useState, useRef } from 'react';
import { Lock, Upload, Trash2, Image as ImageIcon } from 'lucide-react';
import { GAZETTE_ARTICLES } from '../data/loreData';
import { HairlineRule } from './ArchiveOrnaments';

interface GazetteSectionProps {
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  onCloseSecrets: () => void;
  customImages: Record<string, string>;
  onUploadImage: (slotKey: string, file: File) => Promise<boolean>;
  onRemoveImage: (slotKey: string) => void;
}

export function GazetteSection({
  showSecrets,
  onUnlockSecrets,
  onCloseSecrets,
  customImages,
  onUploadImage,
  onRemoveImage,
}: GazetteSectionProps) {
  const [articleIndex, setArticleIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeArticle = GAZETTE_ARTICLES[articleIndex];
  const slotKey = `gazette:${activeArticle.id}`;

  const customSrc = customImages[slotKey];
  const displaySrc = customSrc ?? (!imgErrors[activeArticle.id] ? activeArticle.image : undefined);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadImage(slotKey, file);
    }
    e.target.value = '';
  };

  return (
    <section id="gazette" className="bg-[#EFE9DE]/60 py-8 md:py-12">
      <div className="mx-auto max-w-4xl px-3 sm:px-6 lg:px-8">
        {/* Broadsheet Newspaper Masthead */}
        <div className="border-t-2 border-b-2 border-[#1C1815] py-4 text-center">
          <div className="flex items-center justify-between text-xs text-[#5A5148] mb-1.5">
            <span className="hidden sm:inline font-display-latin tracking-[0.2em]">
              THE IMPERIAL GAZETTE
            </span>
            <span className="mx-auto sm:mx-0 font-mono tabular-nums">
              발레시아 제국 관보 기록실 · ??? — 364
            </span>
            <span className="hidden sm:inline">수도 에델하펜 발행</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#1C1815] sm:text-4xl">
            발레시아 제국 관보
          </h2>
          <p className="mt-1.5 text-xs text-[#5A5148] sm:text-sm">
            제국 연대기 주요 기사 발췌
          </p>
        </div>

        {/* Article Switcher Tabs beneath masthead */}
        <div
          className="mt-5 grid w-full grid-cols-3 divide-x divide-[#C9BDA8] border border-[#C9BDA8] bg-[#FCF9F4]"
          role="tablist"
          aria-label="제국 관보 기사 선택"
        >
          {GAZETTE_ARTICLES.map((article, idx) => {
            const active = idx === articleIndex;
            return (
              <button
                key={article.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setArticleIndex(idx)}
                className={`min-h-[42px] w-full px-2 py-2.5 text-center text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:text-sm ${
                  active
                    ? 'bg-[#1C1815] text-[#FCF9F4]'
                    : 'text-[#453D36] hover:bg-[#EFE9DE] hover:text-[#1C1815]'
                }`}
              >
                {article.yearLabel}
              </button>
            );
          })}
        </div>

        {/* Full-width Article Sheet */}
        <article className="mt-5 border border-[#D7CEBE] bg-[#FCF9F4] p-5 sm:p-8 md:p-10">
          {/* Two-line metadata header */}
          <div className="space-y-0.5 text-xs text-[#5A5148]">
            <p className="font-mono tabular-nums">
              <span className="font-medium text-[#7A1E24]">{activeArticle.yearLabel}</span>
              {' · '}
              <span>{activeArticle.issueNumber}</span>
            </p>
            <p>{activeArticle.location}</p>
          </div>

          <h3 className="prose-justify mt-3 font-editorial text-[19px] font-semibold leading-[1.35] text-[#1C1815] sm:text-2xl md:text-[26px]">
            {activeArticle.headline}
          </h3>
          <p className="prose-justify mt-2 font-editorial text-xs leading-relaxed text-[#5A5148] sm:text-sm">
            {activeArticle.subheadline}
          </p>

          <HairlineRule className="my-5" />

          {/* Top Image Slot inside every article */}
          <figure className="mb-6">
            <div className="overflow-hidden border border-[#C9BDA8] bg-[#EAE3D5] aspect-[4/3]">
              {displaySrc ? (
                <img
                  src={displaySrc}
                  alt={activeArticle.imageCaption ?? activeArticle.headline}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (!customSrc) {
                      setImgErrors((prev) => ({ ...prev, [activeArticle.id]: true }));
                    }
                  }}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#5A5148]">
                  <ImageIcon className="h-8 w-8 opacity-45" aria-hidden="true" />
                  <p className="mt-2.5 font-editorial text-sm font-medium text-[#2B2520]">
                    기사 도판 이미지 미등록
                  </p>
                  <p className="mt-1 text-[11px] text-[#6B6156]">
                    아래 버튼으로 이 기사의 이미지를 추가할 수 있습니다.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <figcaption className="font-editorial text-[11px] leading-relaxed text-[#6B6156] italic whitespace-pre-line">
                {customSrc
                  ? `${activeArticle.yearLabel} 관보 등록 이미지`
                  : activeArticle.imageCaption ?? `${activeArticle.yearLabel} · ${activeArticle.byline}`}
              </figcaption>

              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label={`${activeArticle.yearLabel} 기사 이미지 업로드`}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#B5A892] bg-[#F7F3EC] px-2.5 py-1 text-[11px] font-medium text-[#1C1815] hover:border-[#1C1815] cursor-pointer whitespace-nowrap"
                >
                  <Upload className="h-3 w-3" aria-hidden="true" />
                  <span>{displaySrc ? '이미지 변경' : '이미지 등록'}</span>
                </button>
                {customSrc && (
                  <button
                    type="button"
                    onClick={() => onRemoveImage(slotKey)}
                    className="inline-flex min-h-[34px] items-center justify-center rounded-sm border border-[#D7CEBE] bg-[#F7F3EC] px-2 py-1 text-[#5A5148] hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
                    aria-label="등록 이미지 삭제"
                    title="이미지 삭제"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </figure>

          {/* Article Body */}
          <div className="prose-justify space-y-4 font-editorial text-[15px] leading-[1.88] text-[#26211D]">
            <p className="drop-cap">{activeArticle.leadParagraph}</p>
            {activeArticle.bodyParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Confidential Truth Footnote */}
          {activeArticle.confidentialTruth && (
            <div className="mt-7">
              {showSecrets ? (
                <div className="border border-[#7A1E24]/35 bg-[#7A1E24]/[0.05] p-4 sm:p-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#7A1E24]">
                    기밀 주석 · 사건의 진상
                  </p>
                  <p className="prose-justify mt-1.5 text-sm leading-[1.8] text-[#581318]">
                    {activeArticle.confidentialTruth}
                  </p>
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={onCloseSecrets}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#7A1E24]/35 bg-[#FCF9F4] px-2.5 py-1 text-[11px] font-medium text-[#7A1E24] whitespace-nowrap shrink-0 transition-colors hover:bg-[#7A1E24] hover:text-[#FCF9F4] cursor-pointer"
                    >
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>닫기</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onUnlockSecrets}
                  className="flex min-h-[44px] w-full items-center justify-between border border-dashed border-[#B5A892] px-4 py-3 text-left text-xs text-[#5A5148] transition-colors hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>관보 미게재 — 기밀 주석 봉인</span>
                  </span>
                  <span className="font-medium underline underline-offset-4 whitespace-nowrap shrink-0">
                    열람
                  </span>
                </button>
              )}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
