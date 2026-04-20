"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface Message { role: "assistant" | "user"; content: string; }

const DEMO: Record<string, string> = {
  default: "죄송합니다. AI 상담 기능은 현재 준비 중입니다.\n\n지금은 폼 진단으로 현재 상태를 빠르게 파악해보시는 건 어떨까요?",
  매출: "매출 관련 고민이시군요. AI 상담이 오픈되면 매출 구조를 함께 분석하고 맞춤 솔루션을 제안해드릴 수 있어요.\n\n지금은 폼 진단으로 현재 매출 상태를 빠르게 파악해보세요.",
  마케팅: "마케팅 고민이시군요. AI 상담이 오픈되면 귀사에 맞는 마케팅 방향을 함께 정리해드릴 수 있어요.\n\n지금은 폼 진단으로 마케팅 기반 상태를 먼저 확인해보세요.",
  사람: "조직·인사 관련 고민이시군요. AI 상담 오픈 시 대표님의 업무 부담을 줄이는 방법을 함께 찾아볼 수 있어요.\n\n지금은 폼 진단으로 조직 상태부터 점검해보세요.",
};

function getReply(s: string) {
  if (/매출|판매|영업/.test(s)) return DEMO["매출"];
  if (/마케팅|홍보|광고/.test(s)) return DEMO["마케팅"];
  if (/사람|직원|채용|조직/.test(s)) return DEMO["사람"];
  return DEMO["default"];
}

export default function AiChatPage() {
  const [messages, setMessages] = useState<Message[]>([{
    role: "assistant",
    content: "안녕하세요, 비즈통입니다.\n\n지금 가장 고민되는 건 무엇인가요?\n편하게 말씀해주세요.\n\n예를 들면:\n• \"매출이 안 나요\"\n• \"마케팅을 어떻게 해야 할지 모르겠어요\"\n• \"사람 관리가 힘들어요\"",
  }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  function send() {
    if (!input.trim()) return;
    const msg = input.trim(); setInput("");
    setMessages((p) => [...p, { role: "user", content: msg }]);
    setTyping(true);
    setTimeout(() => { setTyping(false); setMessages((p) => [...p, { role: "assistant", content: getReply(msg) }]); }, 1500);
  }

  return (
    <main className="flex-1 flex flex-col min-h-screen max-h-screen bg-[var(--bg-sub)]">
      <header className="nav-bar sticky top-0 z-50 flex items-center flex-shrink-0">
        <div className="container-md flex items-center justify-between w-full h-full">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                <span className="text-[var(--blue)] text-[13px] font-extrabold">B</span>
              </div>
              <span className="text-white text-[16px] font-bold">비즈통</span>
            </Link>
            <span className="tag bg-[var(--orange)]/20 text-[var(--orange)]">DEMO</span>
          </div>
          <Link href="/diagnosis" className="btn btn-sm btn-white">폼 진단 →</Link>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="container-md max-w-[720px] py-6 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="flex-shrink-0 w-10 h-10 rounded-xl mr-3 mt-1 bg-[var(--blue)] flex items-center justify-center text-white text-[12px] font-extrabold">B</div>
              )}
              <div className={`max-w-[80%] px-5 py-4 text-[14px] leading-relaxed whitespace-pre-line ${
                m.role === "user" ? "rounded-[20px] rounded-br-[4px] bg-[var(--blue)] text-white" : "rounded-[20px] rounded-bl-[4px] bg-white text-[var(--text)] shadow-sm"
              }`}>{m.content}</div>
            </div>
          ))}
          {typing && (
            <div className="chat-bubble flex justify-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl mr-3 mt-1 bg-[var(--blue)] flex items-center justify-center text-white text-[12px] font-extrabold">B</div>
              <div className="px-5 py-4 rounded-[20px] rounded-bl-[4px] bg-white shadow-sm">
                <div className="flex gap-1.5">
                  <span className="typing-dot w-2 h-2 rounded-full bg-[var(--blue-pale)]" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-[var(--blue-pale)]" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-[var(--blue-pale)]" />
                </div>
              </div>
            </div>
          )}
          <div ref={bottom} />
        </div>
      </div>

      <div className="bg-[var(--orange)]/5 border-t border-[var(--orange)]/15 flex-shrink-0">
        <div className="container-md py-2 text-center">
          <p className="text-[11px] text-[var(--orange)] font-bold">AI 상담은 현재 데모 모드입니다 · API 키 연동 후 실제 AI 진단이 가능합니다</p>
        </div>
      </div>

      <div className="bg-white border-t border-[var(--line-light)] flex-shrink-0">
        <div className="container-md max-w-[720px] py-3">
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="고민을 편하게 말씀해주세요..."
              className="flex-1 px-5 py-3 rounded-2xl bg-[var(--bg-sub)] text-[14px] focus:outline-none focus:ring-2 focus:ring-[var(--blue)]/20 focus:bg-white border border-transparent focus:border-[var(--blue)]/30 transition-all placeholder:text-[var(--text-muted)]" />
            <button type="submit" disabled={!input.trim()}
              className={`flex-shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${input.trim() ? "bg-[var(--blue)] text-white hover:bg-[var(--blue-hover)]" : "bg-[var(--line-light)] text-[var(--text-muted)]"}`}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9H15M15 9L10 4M15 9L10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
