import { useState } from 'react';
import { Lock } from 'lucide-react';
import { CHARACTERS, CHARACTER_RELATIONS, CharacterProfile } from '../data/loreData';

interface RelationshipMapProps {
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  onCloseSecrets: () => void;
  customImages: Record<string, string>;
}

function getChar(id: string): CharacterProfile | undefined {
  return CHARACTERS.find((c) => c.id === id);
}

function CirclePortrait({
  id,
  name,
  size = 52,
  nameClassName = 'text-xs',
  customImages,
  isLocked = false,
  isCrimson = false,
  isSelected = false,
  dimmed = false,
  onClick,
}: {
  id: string;
  name: string;
  size?: number;
  nameClassName?: string;
  customImages: Record<string, string>;
  isLocked?: boolean;
  isCrimson?: boolean;
  isSelected?: boolean;
  dimmed?: boolean;
  onClick?: () => void;
}) {
  const char = getChar(id);
  const imgSrc = !isLocked ? (char?.defaultImage ?? customImages[`char:${id}`]) : undefined;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center text-center transition-opacity ${
        dimmed ? 'opacity-30' : 'opacity-100'
      } ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div
        className={`flex items-center justify-center overflow-hidden rounded-full transition-transform ${
          onClick ? 'group-hover:scale-105' : ''
        } ${
          isLocked
            ? 'border-2 border-dashed border-[#B5A892] bg-[#F7F3EC] text-[#7A1E24]'
            : isSelected
              ? 'border-2 border-[#1C1815] ring-2 ring-[#7A1E24]/30'
              : isCrimson
                ? 'border-2 border-[#7A1E24] bg-[#FDF6F6]'
                : 'border-2 border-[#FCF9F4] ring-1 ring-[#B5A892]'
        }`}
        style={{
          width: size,
          height: size,
          backgroundColor:
            !isLocked && !imgSrc && char
              ? char.portraitPalette.bg
              : undefined,
          color:
            !isLocked && !imgSrc && char
              ? char.portraitPalette.accent
              : undefined,
        }}
      >
        {isLocked ? (
          <Lock className="h-4 w-4" aria-hidden="true" />
        ) : imgSrc ? (
          <img
            src={imgSrc}
            alt={name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <span className="font-display-latin text-base font-semibold sm:text-lg">
            {char?.portraitPalette.monogram ?? name.slice(0, 1)}
          </span>
        )}
      </div>
      <span
        className={`mt-2 font-editorial font-semibold leading-tight whitespace-nowrap ${nameClassName} ${
          isCrimson ? 'text-[#7A1E24]' : isLocked ? 'text-[#6B6156]' : 'text-[#1C1815]'
        }`}
      >
        {isLocked ? '기밀' : name}
      </span>
    </button>
  );
}

export function RelationshipMap({
  showSecrets,
  onUnlockSecrets,
  onCloseSecrets,
  customImages,
}: RelationshipMapProps) {
  const [focusId, setFocusId] = useState<string>('johann');
  const activeGroup =
    CHARACTER_RELATIONS.find((g) => g.characterId === focusId) ?? CHARACTER_RELATIONS[0];

  const isFocusLocked = Boolean(activeGroup.secretOnly && !showSecrets);

  return (
    <div className="space-y-5">
      <div className="border border-[#C9BDA8] bg-[#FCF9F4] p-4 sm:p-6">
        <p className="mb-4 text-center text-xs leading-relaxed text-[#5A5148]">
          인물을 누르면 인물과 관련된 사람들의
          <br />
          관계 화살표가 표시됩니다.
        </p>

        {/* Portrait selector row */}
        <div className="flex flex-wrap justify-center gap-3.5 sm:gap-5">
          {CHARACTER_RELATIONS.map((g) => {
            const locked = Boolean(g.secretOnly && !showSecrets);
            const selected = focusId === g.characterId;
            return (
              <CirclePortrait
                key={g.characterId}
                id={g.characterId}
                name={g.shortName}
                size={50}
                nameClassName="text-xs sm:text-[13px]"
                isLocked={locked}
                isSelected={selected && !locked}
                dimmed={!selected && !locked}
                onClick={() => {
                  if (locked) {
                    onUnlockSecrets();
                    return;
                  }
                  setFocusId(g.characterId);
                }}
                customImages={customImages}
              />
            );
          })}
        </div>

        {/* Focused Outgoing Arrow Canvas */}
        <div className="mt-6 border-t border-[#E4DCCD] pt-6">
          {isFocusLocked ? (
            <div className="flex flex-col items-center py-6 text-center">
              <Lock className="h-5 w-5 text-[#7A1E24]" aria-hidden="true" />
              <p className="mt-2 text-xs text-[#5A5148]">기밀 — 기밀 열람 시 공개</p>
            </div>
          ) : (
            <div className="mx-auto flex max-w-xl flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
              {/* Focused character portrait with enlarged name and no group sublabel */}
              <div className="flex flex-col items-center shrink-0 sm:w-32">
                <CirclePortrait
                  id={activeGroup.characterId}
                  name={activeGroup.shortName}
                  size={84}
                  nameClassName="text-lg sm:text-xl"
                  isCrimson={Boolean(activeGroup.secretOnly)}
                  customImages={customImages}
                />
              </div>

              {/* Clean arrow list */}
              <div className="w-full flex-1 space-y-2.5 sm:pt-1">
                {activeGroup.entries
                  .filter((e) => showSecrets || !e.secretOnly)
                  .map((e) => {
                    const isSecretVal =
                      showSecrets &&
                      (e.secretOnly || (e.secretLabel && e.secretLabel !== e.publicLabel));
                    const text =
                      showSecrets && e.secretLabel ? e.secretLabel : e.publicLabel ?? '';
                    return (
                      <div
                        key={e.targetId}
                        className="flex items-center gap-2.5 border-b border-dashed border-[#D7CEBE] pb-2 text-xs"
                      >
                        <span
                          className={`h-[1.5px] w-6 shrink-0 ${
                            isSecretVal ? 'bg-[#7A1E24]' : 'bg-[#8A6B3C]'
                          }`}
                        />
                        <span className="font-editorial text-sm font-semibold text-[#1C1815] whitespace-nowrap">
                          {e.targetLabel}
                        </span>
                        <span className="flex-1 border-b border-dotted border-[#D7CEBE]" />
                        <span
                          className={`shrink-0 font-semibold whitespace-nowrap ${
                            isSecretVal ? 'text-[#7A1E24]' : 'text-[#453D36]'
                          }`}
                        >
                          {text}
                        </span>
                      </div>
                    );
                  })}

                {!showSecrets && activeGroup.entries.some((e) => e.secretOnly) && (
                  <button
                    type="button"
                    onClick={onUnlockSecrets}
                    className="inline-flex items-center gap-1.5 pt-1 text-[11px] text-[#7A1E24] underline underline-offset-4 cursor-pointer"
                  >
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>숨겨진 관계 열람</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom secret control */}
      <div className="flex justify-center pt-1">
        {showSecrets ? (
          <button
            type="button"
            onClick={onCloseSecrets}
            className="inline-flex items-center gap-1 rounded-sm border border-[#7A1E24]/40 bg-[#FCF9F4] px-3 py-1.5 text-[11px] font-medium text-[#7A1E24] whitespace-nowrap shrink-0 transition-colors hover:bg-[#7A1E24] hover:text-[#FCF9F4] cursor-pointer"
          >
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>닫기</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onUnlockSecrets}
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#7A1E24] px-4 py-2 text-xs font-medium text-[#FCF9F4] whitespace-nowrap shrink-0 transition-colors hover:bg-[#581318] cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>기밀 열람</span>
          </button>
        )}
      </div>
    </div>
  );
}
