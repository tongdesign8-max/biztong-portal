"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const painPoints = [
  { icon: "💰", label: "돈이 부족해요", sub: "자금 · 정책자금 · 투자" },
  { icon: "📉", label: "매출이 안 나요", sub: "마케팅 · 영업 · 판로" },
  { icon: "👥", label: "사람이 문제예요", sub: "인사 · 노무 · 조직" },
  { icon: "🔧", label: "기술이 불안해요", sub: "특허 · 인증 · 고도화" },
  { icon: "📋", label: "회사가 복잡해졌어요", sub: "법인 · 세무 · 승계" },
  { icon: "🧭", label: "뭘 해야 할지 모르겠어요", sub: "정보과잉 · 방향부재" },
];

const steps = [
  { num: "01", title: "상태 파악", desc: "간단한 질문 13개에 답하면 귀사의 현재 상태를 진단합니다.", icon: "🔍" },
  { num: "02", title: "방향 정리", desc: "지금 해야 할 것과 하지 않아도 될 것을 구분합니다.", icon: "🧭" },
  { num: "03", title: "다음 행동", desc: "체크리스트와 실행 가이드로 바로 시작할 수 있게 안내합니다.", icon: "🚀" },
];

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }); },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    const el = ref.current;
    if (el) {
      const r = el.querySelectorAll(".reveal");
      r.forEach((n) => observer.observe(n));
      return () => r.forEach((n) => observer.unobserve(n));
    }
  }, []);
  return ref;
}

export default function Home() {
  const ref = useScrollReveal();

  return (
    <div ref={ref}>
      {/* Nav */}
      <nav className="nav-bar fixed top-0 left-0 right-0 z-50 flex items-center">
        <div className="container-lg flex items-center justify-between w-full h-full">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-[var(--blue)] text-[13px] font-extrabold">B</span>
            </div>
            <span className="text-white text-[16px] font-bold">비즈통</span>
          </Link>
          <div className="flex items-center gap-7">
            <Link href="/diagnosis" className="nav-link hidden sm:block">진단하기</Link>
            <Link href="/ai-chat" className="nav-link hidden sm:block">AI 상담</Link>
            <Link href="/diagnosis" className="btn btn-sm btn-blue">시작하기</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="sec-dark pt-[130px] pb-[80px] sm:pt-[160px] sm:pb-[110px]">
        <div className="container-md text-center">
          <p className="reveal chip bg-[var(--blue)]/15 text-[var(--blue-pale)] mb-6">중소기업 애로 해결 포털</p>
          <h1 className="reveal reveal-delay-1 t-xl text-white mb-5">
            지금 가장 고민되는 건<br /><span className="text-[var(--blue-pale)]">무엇인가요?</span>
          </h1>
          <p className="reveal reveal-delay-2 t-body-lg text-white/50 mb-11 max-w-[460px] mx-auto">
            질문만 하면, 문제를 통째로 정리해드립니다.<br />2~3분이면 충분해요.
          </p>
          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/diagnosis" className="btn btn-lg btn-blue">무료 진단 시작하기</Link>
            <Link href="/ai-chat" className="btn btn-lg btn-outline-w">AI에게 물어보기</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="sec-white py-14 sm:py-20 border-b border-[var(--line-light)]">
        <div className="container-md">
          <div className="reveal grid grid-cols-3 gap-6 max-w-[600px] mx-auto">
            {[
              { n: "13", u: "개", l: "간단한 질문", ic: "📝" },
              { n: "2", u: "분", l: "소요 시간", ic: "⏱️" },
              { n: "5", u: "가지", l: "맞춤 유형 분석", ic: "📊" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <span className="emoji-lg block mb-3">{s.ic}</span>
                <p className="text-[32px] sm:text-[40px] font-extrabold tracking-tight leading-none text-[var(--blue)]">
                  {s.n}<span className="text-[18px] font-bold text-[var(--blue-pale)] ml-0.5">{s.u}</span>
                </p>
                <p className="text-[13px] text-[var(--text-muted)] mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="sec sec-gray">
        <div className="container-lg">
          <div className="text-center mb-12 sm:mb-16">
            <div className="reveal accent-line mx-auto mb-5" />
            <h2 className="reveal reveal-delay-1 t-lg">애로는 &lsquo;분야&rsquo;가 아니라<br />&lsquo;상황&rsquo;입니다</h2>
            <p className="reveal reveal-delay-2 t-body mt-4">어떤 상황이신가요?</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[960px] mx-auto">
            {painPoints.map((p, i) => (
              <Link key={p.label} href="/diagnosis" className={`reveal reveal-delay-${Math.min(i+1,5)} card flex items-center gap-5 p-6`}>
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-[var(--blue-light)] flex items-center justify-center emoji-md">
                  {p.icon}
                </div>
                <div>
                  <span className="font-bold text-[16px] block mb-0.5">{p.label}</span>
                  <span className="text-[13px] text-[var(--text-muted)]">{p.sub}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="sec sec-white">
        <div className="container-md">
          <div className="text-center mb-12 sm:mb-16">
            <div className="reveal accent-line mx-auto mb-5" />
            <h2 className="reveal reveal-delay-1 t-lg">복잡한 건<br />비즈통이 할게요</h2>
          </div>
          {steps.map((s, i) => (
            <div key={s.num} className={`reveal reveal-delay-${Math.min(i+1,4)} flex gap-6 items-start py-10 ${i < steps.length-1 ? "border-b border-[var(--line-light)]" : ""}`}>
              <div className="flex-shrink-0 w-[72px] h-[72px] rounded-2xl bg-[var(--bg-sub)] flex items-center justify-center emoji-lg">{s.icon}</div>
              <div className="flex-1 pt-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="tag bg-[var(--blue)] text-white">STEP {s.num}</span>
                  <h3 className="t-sm">{s.title}</h3>
                </div>
                <p className="t-body">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <section className="sec sec-dark">
        <div className="container-md">
          <h2 className="reveal t-lg text-white text-center mb-12 sm:mb-16">
            &ldquo;정보가 많은 곳&rdquo;이<br />아닙니다
          </h2>
          <div className="reveal reveal-delay-1 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8">
              <p className="text-[12px] font-bold text-white/30 uppercase tracking-widest mb-6">일반 사이트</p>
              <ul className="space-y-5">
                {["정보 나열","분야별 분류","알려주는 곳"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] text-white/40">
                    <span className="w-6 h-6 rounded-lg bg-white/8 flex items-center justify-center text-[11px] text-white/30 flex-shrink-0">✕</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[var(--blue)] p-6 sm:p-8">
              <p className="text-[12px] font-bold text-white/60 uppercase tracking-widest mb-6">비즈통</p>
              <ul className="space-y-5">
                {["문제 진단","상황별 분류","정리해주는 곳"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[15px] text-white font-bold">
                    <span className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center text-[11px] text-white flex-shrink-0">✓</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec sec-white text-center">
        <div className="container-md max-w-[560px]">
          <div className="reveal emoji-xl mb-6">💡</div>
          <h2 className="reveal reveal-delay-1 t-lg mb-4">지금 1분만<br />투자해보세요</h2>
          <p className="reveal reveal-delay-2 t-body-lg mb-10">&ldquo;아, 내가 이 상태였구나&rdquo;를 느끼게 해드려요.</p>
          <div className="reveal reveal-delay-3">
            <Link href="/diagnosis" className="btn btn-lg btn-blue">무료 진단 시작하기</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--bg-sub)] py-10 border-t border-[var(--line-light)]">
        <div className="container-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/diagnosis" className="text-[13px] text-[var(--text-sub)] hover:text-[var(--text)] font-medium">진단하기</Link>
            <Link href="/ai-chat" className="text-[13px] text-[var(--text-sub)] hover:text-[var(--text)] font-medium">AI 상담</Link>
          </div>
          <p className="text-[12px] text-[var(--text-muted)]">&copy; 2026 비즈통(BizTong). 행동을 강요하지 않습니다. 판단을 쉽게 만듭니다.</p>
        </div>
      </footer>
    </div>
  );
}
