import React, { useState, useRef } from 'react';
import { Upload, RotateCcw, Map as MapIcon } from 'lucide-react';
import {
  VALESIA_REGIONS,
  WALDHEIM_REGION,
  EmpireRegion,
} from '../data/loreData';
import { DistrictEmblem, HairlineRule } from './ArchiveOrnaments';

interface MapSectionProps {
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  customImages: Record<string, string>;
  onUploadImage: (slotKey: string, file: File) => Promise<boolean>;
  onRemoveImage: (slotKey: string) => void;
}

/** West (Edelhafen capital): 지도 → 설명 → 세부 지역 칸(4+3 ㄱ-ㅎ) → 세부 지역 설명 칸 */
function EdelhafenAtlasPanel({
  region,
  customImages,
  onUploadImage,
  onRemoveImage,
}: {
  region: EmpireRegion;
  customImages: Record<string, string>;
  onUploadImage: (slotKey: string, file: File) => Promise<boolean>;
  onRemoveImage: (slotKey: string) => void;
}) {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(region.places[0].id);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const selectedPlace =
    region.places.find((p) => p.id === selectedPlaceId) ?? region.places[0];

  const slotKey = `district:${selectedPlace.id}`;
  const currentImage = customImages[slotKey] ?? selectedPlace.defaultImage;
  const hasCustomImage = Boolean(customImages[slotKey]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadImage(slotKey, file);
    e.target.value = '';
  };

  const topRow = region.places.slice(0, 4);
  const bottomRow = region.places.slice(4);

  const renderPlaceButton = (p: EmpireRegion['places'][number]) => {
    const active = p.id === selectedPlace.id;
    return (
      <button
        key={p.id}
        type="button"
        onClick={() => setSelectedPlaceId(p.id)}
        className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          active
            ? 'bg-[#1C1815] text-[#FCF9F4]'
            : 'border border-[#C9BDA8] bg-[#FCF9F4] text-[#453D36] hover:border-[#1C1815]'
        }`}
      >
        {p.name}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* 1. 지도 */}
      <figure className="border border-[#B5A892] bg-[#FCF9F4] p-1 sm:p-1.5">
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#C9BDA8] bg-[#EAE3D5]">
          {region.defaultMapImage ? (
            <img
              src={region.defaultMapImage}
              alt={region.mapLabel}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
              style={{
                background:
                  'linear-gradient(155deg, #F3EEE4 0%, #FCF9F4 55%, #ECE4D6 100%)',
              }}
            >
              <MapIcon className="h-9 w-9 text-[#B5A892]" strokeWidth={1.3} aria-hidden="true" />
              <p className="mt-3 font-editorial text-base font-medium text-[#453D36]">
                {region.mapLabel}
              </p>
            </div>
          )}
        </div>
        <figcaption className="mt-2.5 px-1 pb-1 font-editorial text-[11px] leading-relaxed text-[#6B6156] italic">
          지도 1. 수도 에델하펜
        </figcaption>
      </figure>

      {/* 2. 설명 */}
      <div className="border border-[#D7CEBE] bg-[#FCF9F4] px-4 py-3.5 sm:px-5 sm:py-4">
        <p className="text-[11px] font-medium text-[#6B6156]">{region.metaLine}</p>
        <p className="prose-justify mt-1.5 text-sm leading-relaxed text-[#2B2520]">
          {region.overview}
        </p>
      </div>

      {/* 3. 세부 지역 칸 (4 + 3 가운데 맞춤, ㄱ-ㅎ 순) */}
      <div className="flex flex-col items-center gap-2 pt-1">
        <div className="flex flex-wrap justify-center gap-2">
          {topRow.map(renderPlaceButton)}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {bottomRow.map(renderPlaceButton)}
        </div>
      </div>

      {/* 4. 세부 지역 설명 칸 (확대 버튼 제거) */}
      <aside className="archive-frame p-5 sm:p-7">
        <div>
          <p className="text-[11px] text-[#6B6156]">
            {region.name} · {selectedPlace.direction}
          </p>
          <h4 className="mt-1 font-editorial text-2xl font-semibold text-[#1C1815]">
            {selectedPlace.name}
          </h4>
          <p className="mt-1.5 font-display-latin text-sm text-[#5A5148]">
            {selectedPlace.nameEn}
          </p>
        </div>

        <div className="mt-4 mx-auto max-w-2xl overflow-hidden border border-[#C9BDA8] bg-[#EAE3D5] aspect-[4/3]">
          {currentImage ? (
            <img
              src={currentImage}
              alt={`${selectedPlace.name} 전경`}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
              style={{
                background:
                  'linear-gradient(160deg, #EFE9DE 0%, #FCF9F4 55%, #E7DFD1 100%)',
              }}
            >
              <DistrictEmblem
                emblem={selectedPlace.emblem}
                color={selectedPlace.accentColor}
                className="h-16 w-16"
              />
              <p className="mt-3 font-editorial text-base font-medium text-[#1C1815]">
                {selectedPlace.name}
              </p>
              <p className="mt-1 text-[11px] text-[#6B6156]">
                지역 이미지 미등록 · 아래 버튼으로 사진 추가 가능
              </p>
            </div>
          )}
        </div>

        <div className="mt-2.5 mx-auto flex max-w-2xl items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={`${selectedPlace.name} 이미지 업로드`}
          />
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-sm border border-[#B5A892] bg-[#FCF9F4] px-3 py-2 text-xs font-medium text-[#1C1815] hover:border-[#1C1815] cursor-pointer whitespace-nowrap"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{currentImage ? '지역 이미지 변경' : '지역 이미지 등록'}</span>
          </button>
          {hasCustomImage && (
            <button
              type="button"
              onClick={() => onRemoveImage(slotKey)}
              className="inline-flex items-center gap-1 rounded-sm border border-[#D7CEBE] bg-[#FCF9F4] px-2.5 py-2 text-xs text-[#5A5148] hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>초기화</span>
            </button>
          )}
        </div>

        <p className="prose-justify mt-5 text-sm leading-[1.85] text-[#2B2520]">
          {selectedPlace.summary}
        </p>

        {selectedPlace.details.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-[#E4DCCD] pt-4 text-xs leading-relaxed text-[#453D36]">
            {selectedPlace.details.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8A6B3C]"
                  aria-hidden="true"
                />
                <span className="prose-justify">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}

/** North / East / South / Waldheim: 지도 → 설명 (확대 버튼 제거) */
function SimpleRegionMapPanel({
  region,
  customImages,
  onUploadImage,
  onRemoveImage,
}: {
  region: EmpireRegion;
  customImages: Record<string, string>;
  onUploadImage: (slotKey: string, file: File) => Promise<boolean>;
  onRemoveImage: (slotKey: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const slotKey = `map:${region.id}`;
  const currentMapImage = customImages[slotKey] ?? region.defaultMapImage;
  const hasCustomImage = Boolean(customImages[slotKey]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUploadImage(slotKey, file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* 1. Uploadable Map Image Frame */}
      <div className="border border-[#B5A892] bg-[#FCF9F4] p-2.5 sm:p-3">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#C9BDA8] bg-[#EAE3D5]">
          {currentMapImage ? (
            <img
              src={currentMapImage}
              alt={region.mapLabel}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
              style={{
                background:
                  'linear-gradient(155deg, #F3EEE4 0%, #FCF9F4 55%, #ECE4D6 100%)',
              }}
            >
              <MapIcon className="h-9 w-9 text-[#B5A892]" strokeWidth={1.3} aria-hidden="true" />
              <p className="mt-3 font-editorial text-base font-medium text-[#453D36]">
                {region.mapLabel}
              </p>
              <p className="mt-1 text-[11px] text-[#6B6156]">
                아래 버튼으로 지도 이미지를 등록할 수 있습니다.
              </p>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-xs text-[#5A5148]">{region.mapLabel}</p>

          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              aria-label={`${region.mapLabel} 이미지 업로드`}
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#B5A892] bg-[#FCF9F4] px-3 py-1 text-xs font-medium text-[#1C1815] hover:border-[#1C1815] cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{currentMapImage ? '이미지 변경' : '이미지 등록'}</span>
            </button>
            {hasCustomImage && (
              <button
                type="button"
                onClick={() => onRemoveImage(slotKey)}
                className="inline-flex min-h-[34px] items-center gap-1 rounded-sm border border-[#D7CEBE] bg-[#FCF9F4] px-2.5 py-1 text-xs text-[#5A5148] hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>초기화</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Description Card below Map */}
      <div className="archive-frame p-5 sm:p-7">
        <p className="text-[11px] font-medium text-[#6B6156]">{region.metaLine}</p>
        <h4 className="mt-1.5 font-editorial text-2xl font-semibold text-[#1C1815]">
          {region.name}
        </h4>
        <p className="mt-1.5 font-display-latin text-sm text-[#5A5148]">{region.nameEn}</p>
        <p className="prose-justify mt-3.5 text-sm leading-[1.85] text-[#2B2520]">
          {region.overview}
        </p>

        {region.places.length > 0 && (
          <dl className="mt-6 divide-y divide-[#E4DCCD] border-t border-b border-[#D7CEBE]">
            {region.places.map((p) => (
              <div key={p.id} className="py-4">
                <dt className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-editorial text-base font-semibold text-[#1C1815]">
                    {p.name}
                  </span>
                  <span className="text-[11px] text-[#6B6156]">{p.direction}</span>
                </dt>
                <dd className="prose-justify mt-1.5 text-sm leading-[1.8] text-[#453D36]">
                  {p.summary}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

export function MapSection({
  customImages,
  onUploadImage,
  onRemoveImage,
}: MapSectionProps) {
  const [activeValesiaId, setActiveValesiaId] = useState<string>('west');

  const activeValesiaRegion =
    VALESIA_REGIONS.find((r) => r.id === activeValesiaId) ?? VALESIA_REGIONS[0];

  return (
    <section id="map" className="bg-[#EFE9DE]/60 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-2.5 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.12em] text-[#5A5148]">
            03. 발레시아 제국 지리 및 인접 국가
          </p>
          <h2
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1815] md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            발레시아 제국 주요 장소
          </h2>
        </div>

        {/* Full-width justified tab bar with vertical dividers: 서부 | 북부 | 동부 | 남부 */}
        <div
          className="mt-6 grid w-full grid-cols-4 divide-x divide-[#C9BDA8] border border-[#C9BDA8] bg-[#FCF9F4]"
          role="tablist"
          aria-label="발레시아 제국 지역 선택"
        >
          {VALESIA_REGIONS.map((reg) => {
            const isActive = reg.id === activeValesiaRegion.id;
            return (
              <button
                key={reg.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveValesiaId(reg.id)}
                className={`min-h-[44px] w-full px-3 py-2.5 text-center text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:text-sm ${
                  isActive
                    ? 'bg-[#1C1815] text-[#FCF9F4]'
                    : 'text-[#453D36] hover:bg-[#EFE9DE] hover:text-[#1C1815]'
                }`}
              >
                {reg.tabLabel}
              </button>
            );
          })}
        </div>

        <HairlineRule className="my-7" />

        {activeValesiaRegion.id === 'west' ? (
          <EdelhafenAtlasPanel
            region={activeValesiaRegion}
            customImages={customImages}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        ) : (
          <SimpleRegionMapPanel
            region={activeValesiaRegion}
            customImages={customImages}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        )}

        {/* Waldheim Empire — Map first -> Description */}
        <div className="mt-16 border-t border-[#1C1815] pt-8">
          <div className="mb-6">
            <p className="font-mono text-xs tracking-[0.12em] text-[#5A5148]">
              04. 인접 제국
            </p>
            <h3
              className="mt-1.5 font-editorial text-2xl font-semibold text-[#1C1815] md:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              발트하임 제국
            </h3>
          </div>

          <SimpleRegionMapPanel
            region={WALDHEIM_REGION}
            customImages={customImages}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        </div>
      </div>
    </section>
  );
}
