import { useState, useEffect } from 'react';
import { Lock, X, ChevronRight, GitBranch } from 'lucide-react';
import { CHARACTERS, CharacterProfile } from '../data/loreData';
import { HairlineRule, PortraitPlaceholderArt } from './ArchiveOrnaments';
import { RelationshipMap } from './RelationshipMap';

interface CharacterSectionProps {
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  onCloseSecrets: () => void;
  customImages: Record<string, string>;
}

type GroupTab = 'main' | 'supporting' | 'npc';

const GROUP_TABS: { id: GroupTab; label: string }[] = [
  { id: 'main', label: '주연' },
  { id: 'supporting', label: '조연' },
  { id: 'npc', label: 'NPC' },
];

function SecretCloseButton({ onClick, className = 'mt-3' }: { onClick: () => void; className?: string }) {
  return (
    <div className={`${className} flex justify-end`}>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1 rounded-sm border border-[#7A1E24]/35 bg-[#FCF9F4] px-2.5 py-1 text-[11px] font-medium text-[#7A1E24] whitespace-nowrap shrink-0 transition-colors hover:bg-[#7A1E24] hover:text-[#FCF9F4] cursor-pointer"
      >
        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>닫기</span>
      </button>
    </div>
  );
}

function PortraitSlot({
  character,
  imageSrc,
}: {
  character: CharacterProfile;
  imageSrc?: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="relative w-full overflow-hidden border border-[#B5A892] bg-[#EAE3D5] aspect-[1216/836]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${character.nameKo} 외형 이미지`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <PortraitPlaceholderArt
            monogram={character.portraitPalette.monogram}
            nameKo={character.nameKo}
            accent={character.portraitPalette.accent}
            ink={character.portraitPalette.ink}
            bg={character.portraitPalette.bg}
          />
        )}
      </div>
    </div>
  );
}

function CharacterDossierBody({
  character,
  showSecrets,
  onUnlockSecrets,
  onCloseSecrets,
  imageSrc,
}: {
  character: CharacterProfile;
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  onCloseSecrets: () => void;
  imageSrc?: string;
}) {
  if (character.profileSecret && !showSecrets) {
    return (
      <div className="archive-frame flex flex-col items-center justify-center p-10 text-center">
        <Lock className="h-7 w-7 text-[#7A1E24]" aria-hidden="true" />
        <p className="mt-4 font-editorial text-xl font-semibold text-[#1C1815]">
          기밀 문서 봉인
        </p>
        <p className="mt-2 text-xs text-[#5A5148]">
          기밀 — 기밀 열람 시 공개
        </p>
        <button
          type="button"
          onClick={onUnlockSecrets}
          className="mt-5 rounded-sm bg-[#7A1E24] px-5 py-2 text-xs font-medium text-[#FCF9F4] transition-colors hover:bg-[#581318] cursor-pointer"
        >
          기밀 열람
        </button>
      </div>
    );
  }

  const isAllTimelineSecret =
    character.timeline && character.timeline.every((ev) => ev.secret);
  const hasAnySecretTimeline =
    character.timeline && character.timeline.some((ev) => ev.secret);

  const publicTraits = character.traits.filter((t) => !t.secret);
  const secretTraits = character.traits.filter((t) => t.secret);
  const hasAnyTraits = publicTraits.length > 0 || secretTraits.length > 0;
  const showAttire = character.attire.trim().length > 0;

  return (
    <div className="archive-frame p-6 md:p-9 lg:p-10">
      {/* Official Header — two-line metadata, no seal stamp, no stars */}
      <div className="border-b border-[#C9BDA8] pb-5">
        <div className="space-y-0.5 text-xs text-[#5A5148]">
          <p className="font-mono text-[10px] tracking-tight whitespace-nowrap tabular-nums sm:text-xs">
            {character.accessionCode} · 제국 인물 신원 문서
          </p>
          <p>{character.role}</p>
        </div>
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <h3 className="font-editorial text-[19px] font-semibold whitespace-nowrap text-[#1C1815] sm:text-2xl md:text-3xl">
            {character.nameKo}
          </h3>
          <p className="font-display-latin text-base tracking-wide text-[#5A5148]">
            {character.nameEn}
          </p>
        </div>
      </div>

      {/* Landscape 1216x836 Portrait Frame */}
      <div className="mt-7 mx-auto max-w-2xl">
        <PortraitSlot
          character={character}
          imageSrc={imageSrc}
        />
      </div>

      {/* Structured Specs & Details */}
      <div className="mt-8">
        {character.publicSoulNotice && !showSecrets && (
          <div className="prose-justify mb-6 border border-[#D7CEBE] bg-[#F7F3EC] px-4 py-3 text-sm leading-relaxed text-[#3B342E]">
            {character.publicSoulNotice}
          </div>
        )}

        {character.secretSoulNotice && (
          <div className="mb-6">
            {showSecrets ? (
              <div className="border border-[#7A1E24]/35 bg-[#7A1E24]/[0.05] px-3.5 py-3 text-[11px] leading-relaxed text-[#581318] sm:text-[13px]">
                <p className="whitespace-pre-line">{character.secretSoulNotice}</p>
                {!character.profileSecret && (
                  <SecretCloseButton onClick={onCloseSecrets} className="mt-2.5" />
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onUnlockSecrets}
                className="flex w-full items-center justify-between border border-dashed border-[#B5A892] px-4 py-3 text-xs text-[#5A5148] transition-colors hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>기밀 — 기밀 열람 시 공개</span>
                </span>
                <span className="underline underline-offset-4 whitespace-nowrap">열람</span>
              </button>
            )}
          </div>
        )}

        <dl className="grid grid-cols-1 divide-y divide-[#E4DCCD] border-t border-b border-[#D7CEBE] sm:grid-cols-2">
          <div className="py-3 sm:pr-4">
            <dt className="text-[11px] text-[#6B6156]">성별 · 나이</dt>
            <dd className="mt-0.5 text-sm font-medium text-[#1C1815] tabular-nums">
              {character.gender} · {character.age}
            </dd>
          </div>
          <div className="py-3 sm:border-l sm:border-[#E4DCCD] sm:pl-4">
            <dt className="text-[11px] text-[#6B6156]">신체</dt>
            <dd className="mt-0.5 text-sm font-medium text-[#1C1815] tabular-nums">
              {character.height} · {character.build}
            </dd>
          </div>
          <div className="py-3 sm:col-span-2">
            <dt className="text-[11px] text-[#6B6156]">외형</dt>
            <dd className="prose-justify mt-0.5 text-sm leading-relaxed text-[#2B2520]">
              {character.appearance}
            </dd>
          </div>
          {showAttire && (
            <div className="py-3 sm:col-span-2">
              <dt className="text-[11px] text-[#6B6156]">의상</dt>
              <dd className="prose-justify mt-0.5 text-sm leading-relaxed text-[#2B2520]">
                {character.attire}
              </dd>
            </div>
          )}
          <div className="py-3 sm:pr-4">
            <dt className="text-[11px] text-[#6B6156]">호(好)</dt>
            {character.secretLikes ? (
              <div className="mt-1.5 space-y-2">
                <dd className="prose-justify border border-[#E4DCCD] bg-[#F7F3EC]/70 px-3 py-2 text-sm leading-relaxed text-[#2B2520]">
                  {character.likes}
                </dd>
                {showSecrets ? (
                  <dd className="prose-justify border border-[#7A1E24]/30 bg-[#7A1E24]/[0.04] px-3 py-2 text-sm leading-relaxed text-[#581318]">
                    <p>{character.secretLikes}</p>
                    <SecretCloseButton onClick={onCloseSecrets} className="mt-2" />
                  </dd>
                ) : (
                  <dd>
                    <button
                      type="button"
                      onClick={onUnlockSecrets}
                      className="flex w-full items-center justify-between gap-2 border border-dashed border-[#C9BDA8] px-3 py-2 text-xs text-[#6B6156] transition-colors hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>기밀 — 기밀 열람 시 공개</span>
                      </span>
                      <span className="font-medium text-[#7A1E24] underline underline-offset-4 whitespace-nowrap shrink-0">
                        열람
                      </span>
                    </button>
                  </dd>
                )}
              </div>
            ) : (
              <dd className="prose-justify mt-0.5 text-sm leading-relaxed text-[#2B2520]">
                {character.likes}
              </dd>
            )}
          </div>
          <div className="py-3 sm:border-l sm:border-[#E4DCCD] sm:pl-4">
            <dt className="text-[11px] text-[#6B6156]">불호(不)</dt>
            {character.dislikesSecret ? (
              showSecrets ? (
                <dd className="prose-justify mt-1.5 border border-[#7A1E24]/30 bg-[#7A1E24]/[0.04] px-3 py-2 text-sm leading-relaxed text-[#581318]">
                  <p>{character.dislikes}</p>
                  <SecretCloseButton onClick={onCloseSecrets} className="mt-2" />
                </dd>
              ) : (
                <dd className="mt-1.5">
                  <button
                    type="button"
                    onClick={onUnlockSecrets}
                    className="flex w-full items-center justify-between gap-2 border border-dashed border-[#C9BDA8] px-3 py-2 text-xs text-[#6B6156] transition-colors hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>기밀 — 기밀 열람 시 공개</span>
                    </span>
                    <span className="font-medium text-[#7A1E24] underline underline-offset-4 whitespace-nowrap shrink-0">
                      열람
                    </span>
                  </button>
                </dd>
              )
            ) : (
              <dd className="prose-justify mt-0.5 text-sm leading-relaxed text-[#2B2520]">
                {character.dislikes}
              </dd>
            )}
          </div>
        </dl>

        {/* Personality Boxes */}
        <div className="mt-6 space-y-3">
          <h4 className="font-editorial text-base font-semibold text-[#1C1815]">성격</h4>
          {character.personalitySections.map((sec, sIdx) => {
            if (sec.secret && !showSecrets) {
              return (
                <div
                  key={sec.label || sIdx}
                  className="flex items-center justify-between border border-dashed border-[#C9BDA8] px-4 py-3 text-xs text-[#6B6156]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>기밀 — 기밀 열람 시 공개</span>
                  </span>
                  <button
                    type="button"
                    onClick={onUnlockSecrets}
                    className="text-[#7A1E24] underline underline-offset-4 cursor-pointer"
                  >
                    열람
                  </button>
                </div>
              );
            }
            return (
              <div
                key={sec.label || sIdx}
                className={`border px-4 py-3.5 ${
                  sec.secret
                    ? 'border-[#7A1E24]/30 bg-[#7A1E24]/[0.04]'
                    : 'border-[#E4DCCD] bg-[#F7F3EC]/70'
                }`}
              >
                {sec.label && (
                  <p
                    className={`mb-1.5 text-xs font-semibold ${
                      sec.secret ? 'text-[#7A1E24]' : 'text-[#453D36]'
                    }`}
                  >
                    {sec.label}
                  </p>
                )}
                <p className="prose-justify text-sm leading-[1.75] text-[#2B2520]">
                  {sec.content}
                </p>
                {sec.secret && showSecrets && (
                  <SecretCloseButton onClick={onCloseSecrets} className="mt-2.5" />
                )}
              </div>
            );
          })}
        </div>

        {/* Traits Boxes — omitted completely if empty; optional public label */}
        {hasAnyTraits && (
          <div className="mt-6 space-y-3">
            <h4 className="font-editorial text-base font-semibold text-[#1C1815]">특징</h4>

            {publicTraits.length > 0 && (
              <div className="border border-[#E4DCCD] bg-[#F7F3EC]/70 px-4 py-3.5">
                {!character.hidePublicTraitLabel && (
                  <p className="mb-1.5 text-xs font-semibold text-[#453D36]">기본</p>
                )}
                <ul className="space-y-2 text-sm leading-[1.75] text-[#2B2520]">
                  {publicTraits.map((trait, idx) => (
                    <li key={idx} className="prose-justify">
                      {trait.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {secretTraits.length > 0 &&
              (showSecrets ? (
                <div className="border border-[#7A1E24]/30 bg-[#7A1E24]/[0.04] px-4 py-3.5">
                  {!character.hideSecretTraitLabel && (
                    <p className="mb-1.5 text-xs font-semibold text-[#7A1E24]">기밀</p>
                  )}
                  <ul className="space-y-2 text-sm leading-[1.75] text-[#581318]">
                    {secretTraits.map((trait, idx) => (
                      <li key={idx} className="prose-justify">
                        {trait.text}
                      </li>
                    ))}
                  </ul>
                  <SecretCloseButton onClick={onCloseSecrets} className="mt-2.5" />
                </div>
              ) : (
                <div className="flex items-center justify-between border border-dashed border-[#C9BDA8] px-4 py-3 text-xs text-[#6B6156]">
                  <span className="inline-flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>기밀 — 기밀 열람 시 공개</span>
                  </span>
                  <button
                    type="button"
                    onClick={onUnlockSecrets}
                    className="text-[#7A1E24] underline underline-offset-4 cursor-pointer"
                  >
                    열람
                  </button>
                </div>
              ))}
          </div>
        )}

        {/* Secret Past (Supporting chars) */}
        {character.secretPast && (
          <div className="mt-6">
            <h4 className="font-editorial text-base font-semibold text-[#1C1815]">과거 기록</h4>
            {showSecrets ? (
              <div className="mt-2.5 border border-[#7A1E24]/30 bg-[#7A1E24]/[0.04] px-4 py-3.5 text-sm leading-[1.8] text-[#581318]">
                <p className="prose-justify">{character.secretPast}</p>
                <SecretCloseButton onClick={onCloseSecrets} className="mt-2.5" />
              </div>
            ) : (
              <button
                type="button"
                onClick={onUnlockSecrets}
                className="mt-2.5 flex w-full items-center justify-between border border-dashed border-[#B5A892] px-4 py-3 text-xs text-[#5A5148] hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>기밀 — 기밀 열람 시 공개</span>
                </span>
                <span className="underline underline-offset-4">열람</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Dedicated Timeline ("과거") */}
      {character.timeline && character.timeline.length > 0 && (
        <div className="mt-10 border-t border-[#C9BDA8] pt-8">
          <h4 className="font-editorial text-xl font-semibold text-[#1C1815]">
            {character.timelineTitle ?? '과거'}
          </h4>

          {isAllTimelineSecret && !showSecrets ? (
            <div className="mt-5 flex flex-col items-center justify-center border border-dashed border-[#B5A892] bg-[#F7F3EC] px-6 py-10 text-center">
              <Lock className="h-5 w-5 text-[#7A1E24]" aria-hidden="true" />
              <p className="mt-3 font-editorial text-base font-medium text-[#1C1815]">
                기밀 — 기밀 열람 시 공개
              </p>
              <button
                type="button"
                onClick={onUnlockSecrets}
                className="mt-4 rounded-sm bg-[#7A1E24] px-5 py-2 text-xs font-medium text-[#FCF9F4] transition-colors hover:bg-[#581318] cursor-pointer"
              >
                기밀 열람
              </button>
            </div>
          ) : (
            <ol className="mt-5 divide-y divide-[#E4DCCD] border-t border-b border-[#D7CEBE]">
              {character.timeline.map((ev) => {
                if (ev.secret && !showSecrets) {
                  return (
                    <li
                      key={ev.age}
                      className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start text-xs text-[#6B6156]"
                    >
                      <div className="sm:col-span-3 md:col-span-2">
                        <span className="inline-flex items-center justify-center rounded-sm border border-[#D7CEBE] bg-[#F7F3EC]/70 px-2.5 py-1 font-mono text-xs font-medium text-[#6B6156] whitespace-nowrap tabular-nums">
                          {ev.age}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 italic sm:col-span-9 md:col-span-10 sm:pt-1">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>기밀 — 기밀 열람 시 공개</span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li
                    key={ev.age}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-3 md:col-span-2">
                      <span
                        className={`inline-flex items-center justify-center rounded-sm border px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap tabular-nums ${
                          ev.secret
                            ? 'border-[#7A1E24]/35 bg-[#7A1E24]/[0.05] text-[#7A1E24]'
                            : 'border-[#C9BDA8] bg-[#F7F3EC] text-[#1C1815]'
                        }`}
                      >
                        {ev.age}
                      </span>
                    </div>
                    <p className="prose-justify text-sm leading-[1.8] text-[#2B2520] sm:col-span-9 md:col-span-10">
                      {ev.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          )}
          {showSecrets && hasAnySecretTimeline && (
            <SecretCloseButton onClick={onCloseSecrets} className="mt-3" />
          )}
        </div>
      )}

      {character.profileSecret && showSecrets && (
        <div className="mt-8 border-t border-[#7A1E24]/25 pt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-[#7A1E24]">
            기밀 지정 인물 문서 열람 중
          </p>
          <button
            type="button"
            onClick={onCloseSecrets}
            className="inline-flex items-center gap-1 rounded-sm border border-[#7A1E24]/40 bg-[#FCF9F4] px-2.5 py-1 text-[11px] font-medium text-[#7A1E24] whitespace-nowrap shrink-0 transition-colors hover:bg-[#7A1E24] hover:text-[#FCF9F4] cursor-pointer"
          >
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>닫기</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function CharacterSection({
  showSecrets,
  onUnlockSecrets,
  onCloseSecrets,
  customImages,
}: CharacterSectionProps) {
  const [activeTab, setActiveTab] = useState<GroupTab>('main');
  const [showRelations, setShowRelations] = useState(false);
  const [modalCharacter, setModalCharacter] = useState<CharacterProfile | null>(null);

  useEffect(() => {
    if (!modalCharacter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalCharacter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalCharacter]);

  const filteredCharacters = CHARACTERS.filter((c) => c.group === activeTab);

  return (
    <section id="characters" className="bg-[#F7F3EC] py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#5A5148] tabular-nums">
            03 · 인물 신원 기록부
          </p>
          <h2
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1815] md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            제국 인물 문서
          </h2>
        </div>

        {/* Centered tabs without counts: 주연 | 조연 | NPC + Relationship Map button beneath */}
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <div
            className="inline-grid w-full max-w-sm grid-cols-3 divide-x divide-[#C9BDA8] border border-[#C9BDA8] bg-[#FCF9F4]"
            role="tablist"
            aria-label="인물 분류"
          >
            {GROUP_TABS.map((tab) => {
              const isActive = !showRelations && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setShowRelations(false);
                    setActiveTab(tab.id);
                  }}
                  className={`min-h-[44px] w-full px-4 py-2.5 text-center text-xs font-medium whitespace-nowrap transition-colors cursor-pointer sm:text-sm ${
                    isActive
                      ? 'bg-[#1C1815] text-[#FCF9F4]'
                      : 'text-[#453D36] hover:bg-[#EFE9DE] hover:text-[#1C1815]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowRelations((prev) => !prev)}
            aria-pressed={showRelations}
            className={`inline-flex min-h-[40px] w-full max-w-sm items-center justify-center gap-2 border px-4 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
              showRelations
                ? 'border-[#7A1E24] bg-[#7A1E24] text-[#FCF9F4]'
                : 'border-[#C9BDA8] bg-[#FCF9F4] text-[#453D36] hover:border-[#7A1E24] hover:text-[#7A1E24]'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>인물 관계도</span>
          </button>
        </div>

        <HairlineRule className="my-7" />

        {showRelations ? (
          <RelationshipMap
            showSecrets={showSecrets}
            onUnlockSecrets={onUnlockSecrets}
            onCloseSecrets={onCloseSecrets}
            customImages={customImages}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {filteredCharacters.map((char) => {
              if (char.profileSecret && !showSecrets) {
                return (
                  <article
                    key={char.id}
                    className="flex flex-col border border-dashed border-[#B5A892] bg-[#F7F3EC] p-4"
                  >
                    <div className="flex aspect-[1216/836] w-full flex-col items-center justify-center border border-dashed border-[#C9BDA8] bg-[#EFE9DE]/60 px-6 text-center">
                      <Lock className="h-6 w-6 text-[#7A1E24]" aria-hidden="true" />
                      <p className="mt-3 font-editorial text-lg font-semibold text-[#1C1815]">
                        기밀 문서
                      </p>
                      <p className="mt-1 text-xs text-[#6B6156]">
                        기밀 — 기밀 열람 시 공개
                      </p>
                    </div>

                    <div className="mt-4 flex flex-1 flex-col">
                      <p className="font-mono text-[11px] text-[#6B6156]">
                        봉인됨
                      </p>
                      <h3 className="mt-1.5 font-editorial text-xl font-semibold text-[#1C1815]">
                        열람 권한 필요
                      </h3>
                      <p className="mt-1.5 text-xs text-[#5A5148]">
                        기밀 — 기밀 열람 시 공개
                      </p>

                      <button
                        type="button"
                        onClick={onUnlockSecrets}
                        className="mt-4 inline-flex items-center justify-between border-t border-[#D7CEBE] pt-3 text-xs font-medium text-[#7A1E24] transition-colors hover:text-[#581318] cursor-pointer"
                      >
                        <span>기밀 열람</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              }

              const imgSrc = char.defaultImage ?? customImages[`char:${char.id}`];
              return (
                <article
                  key={char.id}
                  className={`flex flex-col border bg-[#FCF9F4] p-4 transition-colors ${
                    char.profileSecret
                      ? 'border-[#7A1E24]/45 hover:border-[#7A1E24]'
                      : 'border-[#C9BDA8] hover:border-[#8A6B3C]'
                  }`}
                >
                  <div className="aspect-[1216/836] w-full overflow-hidden border border-[#DDD4C5] bg-[#EAE3D5]">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={`${char.nameKo} 외형 이미지`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <PortraitPlaceholderArt
                        monogram={char.portraitPalette.monogram}
                        nameKo={char.nameKo}
                        accent={char.portraitPalette.accent}
                        ink={char.portraitPalette.ink}
                        bg={char.portraitPalette.bg}
                      />
                    )}
                  </div>

                  {/* Clean preview card: code only (no age), name, role with breathing room, action */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <p className="font-mono text-[11px] text-[#6B6156] tabular-nums">
                      {char.accessionCode}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[17px] font-semibold whitespace-nowrap text-[#1C1815] sm:text-xl">
                      {char.nameKo}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#5A5148]">{char.role}</p>

                    <button
                      type="button"
                      onClick={() => setModalCharacter(char)}
                      className="mt-4 inline-flex items-center justify-between border-t border-[#E4DCCD] pt-3 text-xs font-medium text-[#1C1815] transition-colors hover:text-[#7A1E24] cursor-pointer"
                    >
                      <span>신원 문서 열람</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Centered Dossier Modal on BOTH mobile and desktop with circular close button spaced away from the document */}
      {modalCharacter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18130F]/70 p-4 backdrop-blur-xs"
          onClick={() => setModalCharacter(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${modalCharacter.nameKo} 신원 문서`}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-3xl flex-col bg-[#F7F3EC] border border-[#C9BDA8] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex shrink-0 items-center justify-end px-4 pt-3 pb-2">
              <button
                type="button"
                onClick={() => setModalCharacter(null)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#B5A892] bg-[#FCF9F4] text-[#1C1815] transition-colors hover:border-[#7A1E24] hover:text-[#7A1E24] cursor-pointer"
                aria-label="문서 닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 pb-4 sm:px-5 sm:pb-5">
              <CharacterDossierBody
                character={modalCharacter}
                showSecrets={showSecrets}
                onUnlockSecrets={onUnlockSecrets}
                onCloseSecrets={onCloseSecrets}
                imageSrc={modalCharacter.defaultImage ?? customImages[`char:${modalCharacter.id}`]}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
