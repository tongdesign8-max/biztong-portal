"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { actionGuides } from "@/lib/action-data";

export default function ActionPage() {
  const params = useParams();
  const typeId = params.type as string;
  const guide = actionGuides[typeId];
  const [done, setDone] = useState<Set<string>>(new Set());
  const [ws, setWs] = useState<Record<number, string>>({});
  const [tab, setTab] = useState<"plan"|"resources"|"worksheet">("plan");

  if (!guide) return (
    <main className="flex-1 flex items-center justify-center min-h-screen">
      <div className="text-center"><p className="text-[17px] mb-4">가이드를 찾을 수 없습니다.</p><Link href="/diagnosis" className="text-[var(--blue)] font-bold hover:underline">진단으로 돌아가기</Link></div>
    </main>
  );

  const total = guide.weekPlan.reduce((s, w) => s + w.tasks.length, 0);
  const cnt = done.size;
  const pct = total > 0 ? (cnt / total) * 100 : 0;
  function toggle(k: string) { const n = new Set(done); if (n.has(k)) n.delete(k); else n.add(k); setDone(n); }

  return (
    <main className="flex-1 min-h-screen bg-[var(--bg-sub)]">
      <header className="nav-bar sticky top-0 z-50 flex items-center">
        <div className="container-md flex items-center justify-between w-full h-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center"><span className="text-[var(--blue)] text-[13px] font-extrabold">B</span></div>
            <span className="text-white text-[16px] font-bold">비즈통</span>
          </Link>
          <Link href={`/result/${typeId}`} className="text-[13px] font-bold text-white/60 hover:text-white">← 진단 결과</Link>
        </div>
      </header>

      <div className="container-md max-w-[720px] py-6 space-y-4">

        {/* Title */}
        <div className="card-flat">
          <div className="h-[4px] bg-[var(--blue)]" />
          <div className="p-6 sm:p-7">
            <div className="flex items-center gap-4 mb-5">
              <span className="emoji-lg">{guide.emoji}</span>
              <div>
                <h1 className="text-[20px] font-extrabold tracking-tight">{guide.pageTitle}</h1>
                <p className="text-[13px] text-[var(--text-muted)]">{guide.typeName}</p>
              </div>
            </div>
            <div className="bg-[var(--bg-sub)] rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] font-bold">실행 진행률</span>
                <span className="text-[13px] font-extrabold text-[var(--blue)]">{cnt} / {total} 완료</span>
              </div>
              <div className="prog"><div className="prog-fill" style={{ width: `${pct}%` }} /></div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card-flat sticky top-[56px] z-40">
          <div className="flex border-b border-[var(--line-light)] px-6">
            {([{k:"plan" as const,l:"4주 실행 플랜"},{k:"resources" as const,l:"지원사업 안내"},{k:"worksheet" as const,l:"자가 점검 워크시트"}]).map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)} className={`tab flex-1 text-center text-[13px] sm:text-[14px] ${tab===t.k?"active":""}`}>{t.l}</button>
            ))}
          </div>
        </div>

        {/* Plan */}
        {tab === "plan" && (
          <div className="space-y-4">
            {guide.weekPlan.map((week, wi) => (
              <div key={wi} className="card-flat p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[var(--blue)] flex items-center justify-center text-white text-[11px] font-extrabold">{wi+1}</span>
                    <h3 className="font-bold text-[15px]">{week.title}</h3>
                  </div>
                  <span className="tag bg-[var(--bg-sub)] text-[var(--text-muted)]">{week.timeEstimate}</span>
                </div>
                <div className="space-y-3">
                  {week.tasks.map((task, ti) => {
                    const key = `${wi}-${ti}`;
                    const d = done.has(key);
                    return (
                      <div key={ti} className={`p-4 rounded-xl border transition-all ${d ? "bg-[var(--bg-sub)] border-[var(--line-light)]" : "bg-white border-[var(--line-light)] hover:border-[var(--blue-pale)]"}`}>
                        <label className="flex items-start gap-3 cursor-pointer">
                          <span onClick={() => toggle(key)} className={`check mt-0.5 ${d ? "on" : ""}`}>
                            {d && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                          </span>
                          <div className="flex-1">
                            <span className={`text-[14px] font-medium ${d ? "line-through text-[var(--text-muted)]" : ""}`}>{task.text}</span>
                            {task.detail && <p className="text-[12px] text-[var(--text-muted)] mt-1">{task.detail}</p>}
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Resources */}
        {tab === "resources" && (
          <div className="space-y-3">
            <p className="text-[13px] text-[var(--text-muted)] px-1 mb-1">모두 정부/공공기관 지원사업입니다. 대부분 무료 또는 저비용입니다.</p>
            {guide.resources.map((r, i) => (
              <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" className="card block p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-bold text-[14px]">{r.name}</span>
                      <span className="tag bg-[var(--blue-light)] text-[var(--blue)]">{r.tag}</span>
                    </div>
                    <p className="text-[12px] text-[var(--text-muted)] mb-1">{r.org}</p>
                    <p className="text-[13px] text-[var(--text-sub)] leading-relaxed">{r.desc}</p>
                  </div>
                  <span className="flex-shrink-0 text-[var(--line)] mt-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Worksheet */}
        {tab === "worksheet" && (
          <div className="space-y-4">
            <div className="card-flat p-6 sm:p-7">
              <h3 className="t-sm mb-2">자가 점검 워크시트</h3>
              <p className="text-[13px] text-[var(--text-muted)] mb-7">아래 질문에 답하면서 현재 상태를 정리해보세요.</p>
              <div className="space-y-6">
                {guide.worksheetQuestions.map((q, i) => (
                  <div key={i}>
                    <label className="block text-[14px] font-bold mb-2">
                      <span className="text-[var(--blue)] mr-1.5">Q{i+1}.</span>{q}
                    </label>
                    <textarea value={ws[i]||""} onChange={(e) => setWs({...ws,[i]:e.target.value})} placeholder="여기에 자유롭게 적어보세요..." rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--bg-sub)] border border-transparent focus:border-[var(--blue)]/30 focus:bg-white focus:ring-2 focus:ring-[var(--blue)]/10 text-[14px] resize-none transition-all placeholder:text-[var(--text-muted)] outline-none" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl p-7 text-center text-white bg-[var(--blue)]">
              <p className="text-[15px] font-bold leading-relaxed">{guide.nextStepMessage}</p>
            </div>
          </div>
        )}

        {/* Bottom nav */}
        <div className="pt-4 pb-8 space-y-3">
          <Link href={`/result/${typeId}`} className="btn btn-lg btn-outline w-full">← 진단 결과로 돌아가기</Link>
          <Link href="/diagnosis" className="block w-full py-3 text-center text-[13px] text-[var(--text-muted)] hover:text-[var(--text)]">다시 진단하기</Link>
        </div>
      </div>
    </main>
  );
}
