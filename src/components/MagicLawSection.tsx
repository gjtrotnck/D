import { Lock } from 'lucide-react';
import { MAGIC_DOCUMENTS } from '../data/loreData';
import { HairlineRule, RoseWaxSeal } from './ArchiveOrnaments';

interface MagicLawSectionProps {
  showSecrets: boolean;
  onUnlockSecrets: () => void;
  onCloseSecrets: () => void;
}

export function MagicLawSection({
  showSecrets,
  onUnlockSecrets,
  onCloseSecrets,
}: MagicLawSectionProps) {
  return (
    <section id="laws" className="bg-[#F7F3EC] py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#5A5148] tabular-nums">
            01 · 제국 법령 문서함
          </p>
          <h2
            className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#1C1815] md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            마법 규정 및 금지 법령
          </h2>
          <p className="mt-2 text-xs leading-relaxed tracking-tight text-[#5A5148] sm:text-[13px] whitespace-nowrap overflow-x-auto">
            황실 마탑과 보안청이 공동 보관하는 공식 성문화 문서입니다.
          </p>
        </div>

        <HairlineRule className="my-7" />

        <div className="grid gap-8 lg:grid-cols-2 items-stretch">
          {MAGIC_DOCUMENTS.map((doc) => {
            const isForbidden = doc.classificationTone === 'forbidden';
            return (
              <article
                key={doc.id}
                className="archive-frame flex flex-col justify-between p-7 md:p-10"
              >
                <div>
                  {/* Document Header — vertically centered alongside vintage rose wax seal */}
                  <div className="flex items-center justify-between gap-3 border-b border-[#D7CEBE] pb-6">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[10px] text-[#5A5148] whitespace-nowrap sm:text-xs">
                        <span className="font-mono tracking-tight tabular-nums">{doc.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className={isForbidden ? 'font-medium text-[#7A1E24]' : ''}>
                          {doc.classification}
                        </span>
                      </div>
                      <h3 className="mt-2 font-editorial text-xl font-semibold whitespace-nowrap text-[#1C1815] sm:text-2xl md:text-[26px]">
                        {doc.title}
                      </h3>
                      {doc.subtitle && (
                        <p className="mt-1 text-xs text-[#5A5148]">{doc.subtitle}</p>
                      )}
                    </div>
                    <RoseWaxSeal size={70} />
                  </div>

                  {/* Issued by — centered */}
                  <div className="mt-4 text-center text-xs text-[#5A5148]">
                    <span>발령 기관 : {doc.issuedBy}</span>
                  </div>

                  {/* Summary */}
                  <p className="prose-justify mt-5 font-editorial text-[15px] leading-[1.85] text-[#2B2520]">
                    {doc.summary}
                  </p>

                  {/* Clauses */}
                  <dl className="mt-7 divide-y divide-[#E4DCCD] border-t border-b border-[#D7CEBE]">
                    {doc.clauses.map((clause) => (
                      <div key={clause.article} className="py-4">
                        <dt className="flex items-baseline gap-2.5">
                          <span className="font-mono text-xs font-medium text-[#7A1E24] tabular-nums shrink-0">
                            {clause.article}
                          </span>
                          <span className="font-editorial text-[15px] font-semibold text-[#1C1815]">
                            {clause.heading}
                          </span>
                        </dt>
                        <dd className="prose-justify mt-2 text-sm leading-[1.75] text-[#453D36]">
                          {clause.body}
                          {clause.confidentialNote && (
                            <div className="mt-3">
                              {showSecrets ? (
                                <div className="border border-[#7A1E24]/30 bg-[#7A1E24]/[0.04] px-3.5 py-2.5 text-xs leading-relaxed text-[#581318]">
                                  <p className="prose-justify">
                                    <span className="font-semibold">기밀 부기 : </span>
                                    {clause.confidentialNote}
                                  </p>
                                  <div className="mt-2 flex justify-end">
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
                                  className="inline-flex items-center gap-1.5 text-xs text-[#7A1E24] underline decoration-[#7A1E24]/40 underline-offset-4 transition-colors hover:text-[#581318] cursor-pointer"
                                >
                                  <Lock className="h-3 w-3" aria-hidden="true" />
                                  <span>기밀 부기 봉인됨 · 열람 권한 해제</span>
                                </button>
                              )}
                            </div>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Official Footer Line */}
                <p className="mt-6 text-xs leading-relaxed text-[#6B6156] whitespace-pre-line">
                  {doc.footerNote}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
