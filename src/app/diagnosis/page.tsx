"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { questions, stepLabels, determineType } from "@/lib/diagnosis-data";

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <main className="flex-1 flex flex-col min-h-screen bg-white">
      <header className="nav-bar sticky top-0 z-50 flex items-center">
        <div className="container-md flex items-center justify-between w-full h-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-[var(--blue)] text-[13px] font-extrabold">B</span>
            </div>
            <span className="text-white text-[16px] font-bold">비즈통</span>
          </Link>
          <Link href="/" className="text-[13px] text-white/60 hover:text-white font-medium">닫기</Link>
        </div>
      </header>

      <div className="flex-1 flex flex-col justify-center">
        <div className="container-md max-w-[520px] py-12 w-full">
          <div className="text-center mb-12">
            <span className="emoji-xl block mb-6">🩺</span>
            <h1 className="t-md mb-3">비즈통 애로 진단</h1>
            <p className="t-body max-w-[360px] mx-auto">
              13개 질문으로 귀사의 현재 상태를 파악하고<br />맞춤 해결 방향을 정리해드립니다
            </p>
          </div>

          <div className="space-y-0 mb-10">
            {[
              { icon: "📋", title: "13개 질문 응답", desc: "체크만 하면 되는 간단한 질문", time: "약 2~3분" },
              { icon: "🔍", title: "유형 분석", desc: "5가지 유형 중 귀사에 맞는 유형 판정", time: "자동 분석" },
              { icon: "📊", title: "종합 리포트 제공", desc: "현재 상태, 로드맵, 체크리스트, 실행 가이드", time: "즉시 확인" },
            ].map((step, i) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-[var(--bg-sub)] flex items-center justify-center emoji-sm flex-shrink-0">{step.icon}</div>
                  {i < 2 && <div className="w-[2px] h-6 bg-[var(--line-light)] my-1" />}
                </div>
                <div className="pb-4 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[15px]">{step.title}</span>
                    <span className="tag bg-[var(--bg-sub)] text-[var(--text-muted)]">{step.time}</span>
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] mt-0.5">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[var(--bg-sub)] rounded-2xl p-5 mb-8 space-y-2.5">
            {["전문 용어 없이, 대표님이 체크만 하면 됩니다","결과는 점수가 아닌 '유형'으로 알려드립니다","진단 결과는 저장되지 않으니 안심하세요"].map((t) => (
              <div key={t} className="flex items-start gap-2.5">
                <span className="text-[var(--blue)] text-[13px] mt-0.5 font-bold">✓</span>
                <span className="text-[13px] text-[var(--text-sub)]">{t}</span>
              </div>
            ))}
          </div>

          <button onClick={onStart} className="btn btn-lg btn-blue w-full">진단 시작하기</button>
        </div>
      </div>
    </main>
  );
}

export default function DiagnosisPage() {
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  if (!started) return <IntroScreen onStart={() => setStarted(true)} />;

  const q = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const currentStep = q.step;

  function handleSelect(value: string) {
    if (q.multiple) {
      const cur = (answers[q.id] as string[]) || [];
      let updated: string[];
      if (cur.includes(value)) updated = cur.filter((v) => v !== value);
      else if (q.maxSelect && cur.length >= q.maxSelect) updated = [...cur.slice(1), value];
      else updated = [...cur, value];
      setAnswers({ ...answers, [q.id]: updated });
    } else {
      const na = { ...answers, [q.id]: value };
      setAnswers(na);
      setTimeout(() => {
        if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
        else router.push(`/result/${determineType(na)}`);
      }, 250);
    }
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
    else router.push(`/result/${determineType(answers)}`);
  }

  function handleBack() { if (currentIndex > 0) setCurrentIndex(currentIndex - 1); }

  const isSelected = (v: string) => { const a = answers[q.id]; if (Array.isArray(a)) return a.includes(v); return a === v; };
  const multiOk = q.multiple && Array.isArray(answers[q.id]) && (answers[q.id] as string[]).length > 0;

  return (
    <main className="flex-1 flex flex-col min-h-screen bg-white">
      <header className="nav-bar sticky top-0 z-50 flex items-center flex-col justify-center">
        <div className="container-md flex items-center justify-between w-full" style={{ height: 50 }}>
          <button onClick={currentIndex > 0 ? handleBack : undefined} className={`w-8 h-8 rounded-full flex items-center justify-center ${currentIndex > 0 ? "hover:bg-white/10 text-white" : "text-transparent pointer-events-none"}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 4L6 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <span className="text-[13px] font-medium text-white/60">{currentIndex + 1} / {questions.length}</span>
          <Link href="/" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 text-white">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </Link>
        </div>
        <div className="px-6 pb-2 w-full">
          <div className="prog max-w-[520px] mx-auto"><div className="prog-fill" style={{ width: `${progress}%` }} /></div>
        </div>
      </header>

      <div className="bg-[var(--bg-sub)] border-b border-[var(--line-light)]">
        <div className="container-md max-w-[520px] py-2.5">
          <div className="flex gap-1.5 overflow-x-auto">
            {stepLabels.map((label, i) => (
              <span key={label} className={`flex-shrink-0 text-[11px] px-3 py-1 rounded-full font-bold ${
                currentStep === i+1 ? "bg-[var(--blue)] text-white" : currentStep > i+1 ? "bg-[var(--blue-light)] text-[var(--blue)]" : "bg-[var(--line-light)] text-[var(--text-muted)]"
              }`}>{label}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col" key={q.id}>
        <div className="container-md max-w-[520px] py-10 w-full flex-1">
          {q.subtitle && <p className="text-[12px] font-bold text-[var(--blue)] mb-3 uppercase tracking-wider">{q.subtitle}</p>}
          <h2 className="t-md mb-8 option-enter">{q.text}</h2>
          <div className="space-y-3">
            {q.options.map((o, i) => (
              <button key={o.value} onClick={() => handleSelect(o.value)}
                className={`option-enter w-full text-left px-5 py-4 rounded-2xl border-2 text-[14px] leading-snug transition-all ${
                  isSelected(o.value) ? "border-[var(--blue)] bg-[var(--blue-light)] text-[var(--blue)] font-bold" : "border-[var(--line-light)] bg-white hover:border-[var(--blue-pale)]"
                }`} style={{ animationDelay: `${i*40}ms` }}>
                <span className="flex items-center gap-3">
                  <span className={`check ${isSelected(o.value) ? "on" : ""}`}>
                    {isSelected(o.value) && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </span>
                  {o.label}
                </span>
              </button>
            ))}
          </div>
          {q.multiple && (
            <div className="mt-8">
              <button onClick={handleNext} disabled={!multiOk}
                className={`btn btn-lg w-full ${multiOk ? "btn-blue" : "bg-[var(--line-light)] text-[var(--text-muted)] cursor-not-allowed"}`}>
                {currentIndex === questions.length - 1 ? "결과 보기" : "다음"}
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
