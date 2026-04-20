"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { resultTypes } from "@/lib/diagnosis-data";

function ChecklistSection({ data }: { data: (typeof resultTypes)[string] }) {
  const [checked, setChecked] = useState<boolean[]>(new Array(data.checklist.length).fill(false));
  const cnt = checked.filter(Boolean).length;
  const ratio = data.checklist.length > 0 ? (cnt / data.checklist.length) * 100 : 0;

  return (
    <div className="space-y-3">
      {data.checklist.map((item, i) => (
        <label key={i} className="flex items-start gap-3.5 cursor-pointer group">
          <span onClick={() => { const n = [...checked]; n[i] = !n[i]; setChecked(n); }}
            className={`check mt-0.5 ${checked[i] ? "on" : ""} group-hover:border-[var(--blue)]`}>
            {checked[i] && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </span>
          <span className={`text-[14px] leading-relaxed ${checked[i] ? "text-[var(--text-muted)] line-through" : ""}`}>{item}</span>
        </label>
      ))}
      <div className="mt-5 p-5 rounded-2xl bg-[var(--bg-sub)]">
        <div className="flex items-center justify-between mb-3">
          <span><span className="font-extrabold text-[18px]">{cnt}</span><span className="text-[var(--text-muted)]"> / {data.checklist.length}개</span></span>
          <span className={`font-bold text-[14px] ${cnt <= data.checkThreshold ? "text-[var(--danger)]" : "text-[var(--green)]"}`}>{Math.round(ratio)}%</span>
        </div>
        <div className="prog"><div className="prog-fill" style={{ width: `${ratio}%`, background: cnt <= data.checkThreshold ? "var(--danger)" : "var(--green)" }} /></div>
        <p className="mt-3 text-[13px]">
          {cnt <= data.checkThreshold
            ? <span className="text-[var(--danger)] font-bold">{data.checkMessage}</span>
            : <span className="text-[var(--green)] font-bold">기본 기반은 갖추고 있습니다. 세부 보완을 추천합니다.</span>}
        </p>
      </div>
    </div>
  );
}

export default function ResultPage() {
  const params = useParams();
  const typeId = params.type as string;
  const data = resultTypes[typeId];
  const [activeTab, setActiveTab] = useState<"roadmap"|"checklist"|"guide">("roadmap");

  if (!data) return (
    <main className="flex-1 flex items-center justify-center min-h-screen">
      <div className="text-center"><p className="text-[17px] mb-4">진단 결과를 찾을 수 없습니다.</p><Link href="/diagnosis" className="text-[var(--blue)] font-bold hover:underline">다시 진단하기</Link></div>
    </main>
  );

  const today = new Date();
  const dateStr = `${today.getFullYear()}.${String(today.getMonth()+1).padStart(2,"0")}.${String(today.getDate()).padStart(2,"0")}`;

  return (
    <main className="flex-1 min-h-screen bg-[var(--bg-sub)]">
      <header className="nav-bar sticky top-0 z-50 flex items-center">
        <div className="container-md flex items-center justify-between w-full h-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center"><span className="text-[var(--blue)] text-[13px] font-extrabold">B</span></div>
            <span className="text-white text-[16px] font-bold">비즈통</span>
          </Link>
          <Link href="/diagnosis" className="text-[13px] font-bold text-white/60 hover:text-white">다시 진단하기</Link>
        </div>
      </header>

      <div className="container-md max-w-[720px] py-6 space-y-4">

        {/* Cover */}
        <div className="card-flat">
          <div className="h-[4px] bg-[var(--blue)]" />
          <div className="p-7 sm:p-8">
            <div className="flex items-center gap-2 mb-8">
              <span className="tag bg-[var(--bg-sub)] text-[var(--text-muted)]">진단 리포트</span>
              <span className="text-[11px] text-[var(--text-muted)]">{dateStr}</span>
            </div>
            <div className="text-center">
              <span className="emoji-xl block mb-4">{data.emoji}</span>
              <div className="inline-block px-5 py-1.5 rounded-full text-[13px] font-extrabold text-white mb-5 bg-[var(--blue)]">{data.name}</div>
              <p className="text-[15px] leading-[1.8] text-[var(--text-sub)] max-w-md mx-auto">{data.summary}</p>
              {data.sourceNote && <p className="text-[11px] text-[var(--text-muted)] mt-4 max-w-sm mx-auto">출처: {data.sourceNote}</p>}
            </div>
          </div>
        </div>

        {/* 01 현재 상태 */}
        <div className="card-flat p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-7 rounded-lg bg-[var(--blue)] flex items-center justify-center text-white text-[11px] font-extrabold">01</span>
            <h3 className="t-sm">현재 상태 요약</h3>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] mb-5">지금 귀사가 처한 상황을 정리하면 다음과 같습니다.</p>
          <div className="space-y-3">
            {data.currentState.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-sub)]">
                <span className="flex-shrink-0 w-6 h-6 rounded-md bg-[var(--blue)] flex items-center justify-center text-[11px] font-extrabold text-white">{i+1}</span>
                <span className="text-[14px] leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 02 핵심 진단 */}
        <div className="card-flat p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-7 rounded-lg bg-[var(--blue)] flex items-center justify-center text-white text-[11px] font-extrabold">02</span>
            <h3 className="t-sm">핵심 진단</h3>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] mb-6">지금 단계에서 중요한 건 더 많은 시도가 아니라 <strong className="text-[var(--text)]">&lsquo;정리된 선택&rsquo;</strong>입니다.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--danger)]/15 bg-[var(--danger)]/[0.02] p-5">
              <p className="text-[12px] font-extrabold text-[var(--danger)] mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[var(--danger)]/10 flex items-center justify-center text-[9px]">✕</span>지금 하지 말 것
              </p>
              <ul className="space-y-3">{data.doNot.map((it, i) => <li key={i} className="text-[13px] text-[var(--text-sub)] leading-relaxed">{it}</li>)}</ul>
            </div>
            <div className="rounded-xl border border-[var(--blue)]/15 bg-[var(--blue-light)] p-5">
              <p className="text-[12px] font-extrabold text-[var(--blue)] mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-[var(--blue)]/10 flex items-center justify-center text-[9px]">✓</span>지금 할 것
              </p>
              <ul className="space-y-3">{data.doNow.map((it, i) => <li key={i} className="text-[13px] font-bold leading-relaxed">{it}</li>)}</ul>
            </div>
          </div>
        </div>

        {/* 03 실행 계획 */}
        <div className="card-flat overflow-hidden">
          <div className="px-6 sm:px-7 pt-6 sm:pt-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-7 rounded-lg bg-[var(--blue)] flex items-center justify-center text-white text-[11px] font-extrabold">03</span>
              <h3 className="t-sm">실행 계획</h3>
            </div>
            <div className="flex gap-6 border-b border-[var(--line-light)]">
              {([{k:"roadmap" as const,l:"해결 로드맵"},{k:"checklist" as const,l:"자가 점검"},{k:"guide" as const,l:"실행 가이드"}]).map((t) => (
                <button key={t.k} onClick={() => setActiveTab(t.k)} className={`tab ${activeTab===t.k?"active":""}`}>{t.l}</button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-7">
            {activeTab === "roadmap" && (
              <div className="space-y-6">
                {data.roadmap.map((step, i) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[var(--blue)] flex items-center justify-center text-white text-[13px] font-extrabold">{step.step}</div>
                      {i < data.roadmap.length-1 && <div className="w-[2px] flex-1 bg-[var(--line-light)] my-1.5" />}
                    </div>
                    <div className="pb-2 pt-1">
                      <p className="font-bold text-[15px] mb-1">{step.title}</p>
                      <p className="text-[13px] text-[var(--text-sub)] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "checklist" && <ChecklistSection data={data} />}
            {activeTab === "guide" && (
              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-[var(--blue-light)] border border-[var(--blue)]/10">
                  <p className="text-[14px] font-bold text-[var(--blue)] mb-1">지금 이 단계의 핵심</p>
                  <p className="text-[13px] text-[var(--text-sub)] leading-relaxed">
                    {data.id === "marketing" && "마케팅을 늘리는 게 아니라, 회사 설명을 먼저 정리하는 것"}
                    {data.id === "revenue" && "매출을 늘리기보다, 매출이 멈춘 지점을 확인하는 것"}
                    {data.id === "org" && "사람을 늘리기 전에, 구조를 먼저 정리하는 것"}
                    {data.id === "tech" && "기술 설명이 아니라, 고객 이해 중심으로 정리하는 것"}
                    {data.id === "lost" && "속도를 늦추고, 방향부터 다시 설정하는 것"}
                  </p>
                </div>
                <div>
                  <p className="tag bg-[var(--danger)]/8 text-[var(--danger)] mb-4">지금 하지 말아야 할 것</p>
                  {data.doNot.map((it, i) => (
                    <div key={i} className="flex items-center gap-3 py-3 border-b border-[var(--bg-sub)] last:border-0">
                      <span className="w-5 h-5 rounded-md bg-[var(--danger)]/8 flex items-center justify-center text-[9px] text-[var(--danger)] flex-shrink-0">✕</span>
                      <span className="text-[13px] text-[var(--text-sub)]">{it}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="tag bg-[var(--blue)]/8 text-[var(--blue)] mb-4">지금 하면 좋은 것</p>
                  {data.doNow.map((it, i) => (
                    <div key={i} className="flex items-center gap-3 py-3 border-b border-[var(--bg-sub)] last:border-0">
                      <span className="w-5 h-5 rounded-md bg-[var(--blue)]/8 flex items-center justify-center text-[9px] text-[var(--blue)] flex-shrink-0">✓</span>
                      <span className="text-[13px] font-bold">{it}</span>
                    </div>
                  ))}
                </div>
                <div className="p-5 rounded-xl bg-[var(--bg-sub)] text-center">
                  <p className="text-[13px] text-[var(--text-sub)]">&ldquo;지금 당장 정답을 주지 않아도,<br /><strong className="text-[var(--text)]">방향만 명확해지면 기업은 스스로 움직일 수 있습니다.</strong>&rdquo;</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 04 사례 */}
        <div className="card-flat p-6 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-7 h-7 rounded-lg bg-[var(--blue)] flex items-center justify-center text-white text-[11px] font-extrabold">04</span>
            <h3 className="t-sm">비슷한 기업의 사례</h3>
          </div>
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--line-light)] mb-5">
            <div className="w-12 h-12 rounded-xl bg-[var(--bg-sub)] flex items-center justify-center emoji-md">🏢</div>
            <div>
              <span className="font-bold text-[14px] block">{data.caseStory.company}</span>
              <span className="text-[11px] text-[var(--text-muted)]">{data.caseStory.source}</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="pl-4 border-l-[3px] border-[var(--line)]">
              <span className="tag bg-[var(--bg-sub)] text-[var(--text-muted)] mb-1.5">BEFORE</span>
              <p className="text-[13px] text-[var(--text-sub)] mt-1.5 leading-relaxed">{data.caseStory.situation}</p>
            </div>
            <div className="pl-4 border-l-[3px] border-[var(--blue)]">
              <span className="tag bg-[var(--blue)] text-white mb-1.5">ACTION</span>
              <p className="text-[13px] mt-1.5 leading-relaxed">{data.caseStory.action}</p>
            </div>
            <div className="p-4 rounded-xl border border-[var(--green)]/15 bg-[var(--green)]/[0.02]">
              <span className="tag bg-[var(--green)]/10 text-[var(--green)] mb-1.5">AFTER</span>
              <p className="text-[14px] mt-1.5 font-bold text-[var(--green)] leading-relaxed">{data.caseStory.result}</p>
            </div>
          </div>
        </div>

        {/* 05 종합 */}
        <div className="rounded-2xl overflow-hidden bg-[var(--blue)]">
          <div className="p-7 sm:p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center text-[11px] font-extrabold">05</span>
              <h3 className="font-bold text-[18px]">종합 정리</h3>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[11px] text-white/50 font-bold uppercase tracking-widest mb-2">진단 유형</p>
                <p className="text-[20px] font-extrabold">{data.emoji} {data.name}</p>
              </div>
              <div className="h-[1px] bg-white/15" />
              <div>
                <p className="text-[11px] text-white/50 font-bold uppercase tracking-widest mb-2">핵심 메시지</p>
                <p className="text-[15px] leading-relaxed font-medium">
                  {data.id === "marketing" && "지금의 문제는 마케팅을 못해서가 아니라, '어떻게 보여야 하는지 정리되지 않은 상태'에 가깝습니다."}
                  {data.id === "revenue" && "문제는 노력 부족이 아니라, '매출이 발생하는 구조 자체가 오래된 상태'일 가능성이 큽니다."}
                  {data.id === "org" && "이 상태가 길어질수록 대표의 피로도와 의사결정 속도가 동시에 떨어질 수 있습니다."}
                  {data.id === "tech" && "이 유형은 기술 문제가 아니라 '전달 방식의 문제'인 경우가 많습니다."}
                  {data.id === "lost" && "이 시기에는 무언가를 더 하기보다, 정리를 먼저 하는 것이 가장 빠른 선택입니다."}
                </p>
              </div>
              <div className="h-[1px] bg-white/15" />
              <div>
                <p className="text-[11px] text-white/50 font-bold uppercase tracking-widest mb-2">첫 번째 액션</p>
                <p className="text-[15px] font-extrabold">{data.roadmap[0].title}</p>
                <p className="text-[13px] text-white/70 mt-1">{data.roadmap[0].description}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3 pt-2">
          <Link href={`/action/${data.id}`} className="btn btn-lg btn-blue w-full">{data.primaryButton} →</Link>
          <Link href={`/action/${data.id}?tab=resources`} className="btn btn-lg btn-outline w-full">{data.secondaryButton}</Link>
          <Link href="/ai-chat" className="btn btn-lg btn-ghost w-full">💬 AI에게 더 자세히 물어보기</Link>
        </div>

        {/* Footer */}
        <div className="text-center py-8">
          <p className="text-[12px] text-[var(--text-muted)] mb-5">비즈통은 행동을 강요하지 않습니다. 판단을 쉽게 만듭니다.</p>
          <div className="flex gap-6 justify-center">
            <Link href="/diagnosis" className="text-[13px] text-[var(--blue)] font-bold hover:underline">다시 진단하기</Link>
            <Link href="/" className="text-[13px] text-[var(--text-muted)] hover:text-[var(--text)]">메인으로</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
