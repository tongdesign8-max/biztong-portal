// 비즈통 애로 진단 데이터
// 출처: 중소벤처기업부 실태조사, KBIZ 중소기업중앙회 애로실태조사,
//       KDI 중소기업 인력난 현황, 소상공인시장진흥공단 폐업실태조사,
//       중소기업기술정보진흥원 R&D 지원사업 성과보고서

export interface Question {
  id: string;
  step: number;
  text: string;
  subtitle?: string;
  options: { label: string; value: string; tags?: string[] }[];
  multiple?: boolean;
  maxSelect?: number;
}

export interface ResultType {
  id: string;
  name: string;
  emoji: string;
  color: string;
  summary: string;
  sourceNote: string;
  currentState: string[];
  roadmap: { step: number; title: string; description: string }[];
  doNot: string[];
  doNow: string[];
  checklist: string[];
  checkThreshold: number;
  checkMessage: string;
  caseStory: {
    company: string;
    source: string;
    situation: string;
    action: string;
    result: string;
  };
  primaryButton: string;
  secondaryButton: string;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 진단 질문지 — 중소벤처기업부 실태조사 항목 기반 재구성
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const questions: Question[] = [
  // STEP 1: 기업 기본 정보
  {
    id: "stage",
    step: 1,
    text: "현재 회사의 단계에 가장 가까운 것은?",
    subtitle: "기업 기본 정보",
    options: [
      { label: "창업 초기 (매출 발생 전 또는 연 매출 1억 미만)", value: "startup" },
      { label: "성장 초기 (연 매출 1~10억)", value: "early_growth" },
      { label: "성장 단계 (연 매출 10~50억)", value: "growth" },
      { label: "안정/성숙 단계 (연 매출 50억 이상)", value: "stable" },
    ],
  },
  {
    id: "industry",
    step: 1,
    text: "업종은 무엇인가요?",
    subtitle: "한국표준산업분류(KSIC) 기반 6대 분류",
    options: [
      { label: "제조업 (식료품·화학·금속·전자제품 등)", value: "manufacturing", tags: ["tech"] },
      { label: "건설/부동산 (건물 건설·토목·부동산 임대 및 개발)", value: "construction_realestate", tags: ["funding"] },
      { label: "유통/서비스 (도소매·숙박 및 음식점업)", value: "retail_service", tags: ["revenue"] },
      { label: "ICT/지식서비스 (정보통신·전문/과학 및 기술 서비스)", value: "ict_knowledge", tags: ["tech"] },
      { label: "금융/보험 (금융업·보험 및 연금업)", value: "finance_insurance" },
      { label: "공공/기타 (공공행정·교육·보건 및 사회복지)", value: "public_etc" },
    ],
  },
  {
    id: "pain_primary",
    step: 1,
    text: "현재 경영에서 가장 어려운 점은?",
    subtitle: "최대 2개 선택 (중소기업 경영애로 조사 기준 항목)",
    multiple: true,
    maxSelect: 2,
    options: [
      // 중소기업중앙회 애로실태조사 상위 항목 기반
      { label: "내수 부진 / 판매 감소", value: "sales_decline", tags: ["revenue"] },
      { label: "원자재·원가 상승", value: "cost_increase", tags: ["revenue", "funding"] },
      { label: "인력 채용 및 유지 어려움", value: "labor_shortage", tags: ["hr"] },
      { label: "자금 조달 / 현금흐름 부족", value: "cash_flow", tags: ["funding"] },
      { label: "과당 경쟁 / 시장 포화", value: "competition", tags: ["revenue"] },
      { label: "기술력·제품 경쟁력 부족", value: "tech_gap", tags: ["tech"] },
      { label: "잘 모르겠다 / 전반적으로 어렵다", value: "overall_hard", tags: ["lost"] },
    ],
  },

  // STEP 2: 매출·시장 상태
  {
    id: "revenue_trend",
    step: 2,
    text: "최근 1년간 매출 추이는?",
    subtitle: "매출·시장 상태",
    options: [
      { label: "10% 이상 성장", value: "growing_fast" },
      { label: "소폭 증가 (0~10%)", value: "growing_slow" },
      { label: "정체 (전년과 비슷)", value: "stagnant", tags: ["revenue"] },
      { label: "감소 추세", value: "declining", tags: ["revenue"] },
      { label: "아직 매출이 거의 없음", value: "no_revenue", tags: ["revenue", "lost"] },
    ],
  },
  {
    id: "customer_dependency",
    step: 2,
    text: "전체 매출에서 상위 3개 거래처가 차지하는 비율은?",
    subtitle: "매출 집중도 (중소기업 매출구조 리스크 지표)",
    options: [
      { label: "70% 이상 (특정 거래처에 크게 의존)", value: "high_dep", tags: ["revenue"] },
      { label: "40~70%", value: "mid_dep", tags: ["revenue"] },
      { label: "40% 미만 (분산되어 있음)", value: "low_dep" },
      { label: "아직 파악 안 됨", value: "unknown", tags: ["lost"] },
    ],
  },
  {
    id: "marketing_status",
    step: 2,
    text: "마케팅·홍보 활동을 하고 있나요?",
    options: [
      { label: "전담 인력 또는 외부 대행사가 있음", value: "has_team" },
      { label: "대표 또는 직원이 겸임으로 진행", value: "part_time", tags: ["marketing"] },
      { label: "시도했지만 효과를 모르겠음", value: "tried_no_effect", tags: ["marketing"] },
      { label: "거의 하지 않음 / 할 여력이 없음", value: "none", tags: ["marketing", "funding"] },
    ],
  },

  // STEP 3: 인력·조직
  {
    id: "hiring_difficulty",
    step: 3,
    text: "인력 채용이 어렵다면, 주된 원인은?",
    subtitle: "인력·조직 상태 (고용노동부 인력부족 실태조사 항목 기반)",
    options: [
      { label: "지원자 자체가 부족 (구인난)", value: "no_applicants", tags: ["hr"] },
      { label: "임금·복지 수준 경쟁이 안 됨", value: "wage_gap", tags: ["hr", "funding"] },
      { label: "필요한 역량을 가진 인재를 못 찾음 (미스매치)", value: "skill_mismatch", tags: ["hr"] },
      { label: "채용해도 금방 퇴사함 (이직률 높음)", value: "high_turnover", tags: ["hr"] },
      { label: "인력 문제는 크게 없음", value: "no_issue" },
    ],
  },
  {
    id: "ceo_workload",
    step: 3,
    text: "대표의 업무 부담은 어느 정도인가요?",
    options: [
      { label: "영업·생산·관리를 거의 혼자 처리", value: "overloaded", tags: ["hr"] },
      { label: "핵심 의사결정은 내가, 실무는 직원이", value: "balanced" },
      { label: "각 부서에 위임이 되어 있음", value: "delegated" },
      { label: "체계가 없어서 뒤죽박죽", value: "chaotic", tags: ["hr", "lost"] },
    ],
  },

  // STEP 4: 기술·혁신
  {
    id: "tech_investment",
    step: 4,
    text: "기술 개발이나 디지털 전환에 투자하고 있나요?",
    subtitle: "기술·혁신 역량 (중소기업 디지털전환 실태조사 기반)",
    options: [
      { label: "R&D 인력이 있고 정기적으로 투자", value: "active_rd" },
      { label: "정부 R&D 지원사업을 활용 중", value: "govt_rd", tags: ["tech"] },
      { label: "필요성은 느끼지만 여력이 없음", value: "want_but_cant", tags: ["tech", "funding"] },
      { label: "현재 기술로 충분하다고 생각함", value: "sufficient" },
      { label: "디지털 전환이 뭔지 잘 모르겠음", value: "dont_know", tags: ["tech", "lost"] },
    ],
  },
  {
    id: "product_competitiveness",
    step: 4,
    text: "우리 제품/서비스의 시장 경쟁력은?",
    options: [
      { label: "기술·품질에서 확실한 우위가 있음", value: "strong" },
      { label: "경쟁력은 있으나 알려지지 않음", value: "hidden_strength", tags: ["tech", "marketing"] },
      { label: "경쟁사와 비슷한 수준", value: "average", tags: ["tech"] },
      { label: "가격으로만 경쟁하고 있음", value: "price_only", tags: ["tech", "revenue"] },
      { label: "솔직히 뒤처지는 느낌", value: "falling_behind", tags: ["tech"] },
    ],
  },

  // STEP 5: 자금·종합
  {
    id: "funding_status",
    step: 5,
    text: "현재 자금 상황은?",
    subtitle: "자금·종합 인식 (KBIZ 금융이용 애로실태 조사 기반)",
    options: [
      // KBIZ 2025: 40%가 자금사정 악화 응답
      { label: "여유 있음 (운영자금 3개월 이상)", value: "comfortable" },
      { label: "빠듯하지만 운영 가능", value: "tight" },
      { label: "자금 압박이 심함 (외부 조달 필요)", value: "stressed", tags: ["funding"] },
      { label: "당장 급여·임대료 걱정", value: "critical", tags: ["funding", "lost"] },
    ],
  },
  {
    id: "govt_support",
    step: 5,
    text: "정부 지원사업을 활용해본 경험은?",
    options: [
      { label: "여러 차례 선정되어 활용 중", value: "experienced" },
      { label: "1~2번 해봤는데 복잡했음", value: "tried_once", tags: ["lost"] },
      { label: "신청해봤지만 탈락했음", value: "rejected", tags: ["lost"] },
      { label: "어떤 지원이 있는지 모름", value: "unaware", tags: ["lost"] },
    ],
  },
  {
    id: "overall_feeling",
    step: 5,
    text: "현재 회사 상황을 가장 잘 표현하는 문장은?",
    subtitle: "종합 자기 인식",
    options: [
      { label: "방향은 있고, 실행력을 높이고 싶다", value: "on_track" },
      { label: "해야 할 건 많은데 우선순위를 모르겠다", value: "no_priority", tags: ["lost"] },
      { label: "혼자 판단하기 어렵고, 전문가 도움이 필요하다", value: "need_help", tags: ["lost"] },
      { label: "솔직히 지금은 버티는 단계다", value: "surviving", tags: ["funding", "lost"] },
    ],
  },
];

export const stepLabels = [
  "기업 정보",
  "매출·시장",
  "인력·조직",
  "기술·혁신",
  "자금·종합",
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 유형 판정 로직
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function determineType(answers: Record<string, string | string[]>): string {
  const tagCounts: Record<string, number> = {
    marketing: 0,
    revenue: 0,
    hr: 0,
    tech: 0,
    funding: 0,
    lost: 0,
  };

  for (const q of questions) {
    const answer = answers[q.id];
    if (!answer) continue;
    const values = Array.isArray(answer) ? answer : [answer];
    for (const val of values) {
      const option = q.options.find((o) => o.value === val);
      if (option?.tags) {
        for (const tag of option.tags) {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        }
      }
    }
  }

  // 자금은 별도 유형이므로 합산하지 않음
  const types: [string, number][] = [
    ["revenue", tagCounts.revenue + tagCounts.marketing * 0.8],
    ["hr", tagCounts.hr],
    ["tech", tagCounts.tech],
    ["funding", tagCounts.funding],
    ["lost", tagCounts.lost],
  ];

  types.sort((a, b) => b[1] - a[1]);

  if (types[0][1] === 0) return "lost";
  return types[0][0];
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 유형별 결과 데이터 — 실제 통계·조사 결과 기반
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const resultTypes: Record<string, ResultType> = {
  revenue: {
    id: "revenue",
    name: "매출·시장 구조 문제형",
    emoji: "📉",
    color: "#f59e0b",
    summary:
      "귀사의 핵심 병목은 '매출이 발생하는 구조' 자체에 있습니다. 소상공인 폐업 원인 1위가 '수익성 악화·매출 부진(86.7%)'이며, 그 원인은 내수 부진에 따른 고객 감소(52.2%), 원가 상승(46.0%), 과당 경쟁(33.9%)입니다.",
    sourceNote: "소상공인시장진흥공단 2025 폐업실태조사, KBIZ 금융이용 애로실태 보고서",
    currentState: [
      "매출이 특정 거래처나 특정 방식에 과도하게 의존 중",
      "신규 고객 유입 경로가 없거나 불분명",
      "영업과 마케팅이 분리되지 않고, 대표가 직접 영업 중",
      "원가 상승분을 가격에 전가하지 못하는 구조",
    ],
    roadmap: [
      {
        step: 1,
        title: "매출 구조 현황 분석",
        description: "고객별·제품별 매출 비중을 정리. 상위 3개 거래처 의존도가 70% 이상이면 분산이 시급합니다. (중소기업의 48%가 신규거래처 발굴을 최우선 경영전략으로 응답)",
      },
      {
        step: 2,
        title: "반복 가능한 고객 유형 도출",
        description: "가장 수익성 높은 고객을 분석하고, 비슷한 고객을 찾을 수 있는 채널을 1개 확보합니다. 중소기업유통센터, 공공조달 등 정부 판로 지원을 먼저 확인.",
      },
      {
        step: 3,
        title: "원가 구조 재점검",
        description: "원부자재 가격 상승(51.5%)과 인건비 상승(33.0%)이 자금 악화의 주 원인. 원가 절감 또는 가격 재설정이 필요한 시점인지 판단.",
      },
    ],
    doNot: [
      "무조건 가격 인하로 경쟁 (수익성만 악화)",
      "검증 없이 새로운 사업 분야 확장",
      "매출 구조 분석 없이 마케팅 비용 투입",
    ],
    doNow: [
      "고객별·제품별 매출 비중표 만들기 (엑셀 1장이면 충분)",
      "중소기업유통센터 판로지원 프로그램 확인",
      "기존 고객 중 '재구매 가능성 높은 고객'에게 먼저 연락",
    ],
    checklist: [
      "최근 1년 매출 데이터를 고객별로 분류해본 적이 있다",
      "상위 3개 거래처 외에 신규 매출원이 있다",
      "제품/서비스 원가율을 정확히 알고 있다",
      "고객이 우리를 선택하는 이유를 3가지 이상 설명할 수 있다",
      "정부 판로지원 프로그램(동행축제, 공공조달 등)을 1개 이상 알고 있다",
      "최근 6개월 내 신규 거래처를 1곳 이상 확보했다",
      "영업활동을 대표 외 다른 사람도 할 수 있는 구조다",
    ],
    checkThreshold: 3,
    checkMessage: "3개 이하 체크 → 매출 구조 재점검이 시급합니다",
    caseStory: {
      company: "연 매출 12억 식품 제조업 (경기도)",
      source: "중소기업유통센터 동행축제 참여 사례",
      situation: "대형마트 1곳에 매출 75% 의존. 코로나 이후 물량 축소 요청에 매출 30% 감소. 새 거래처 발굴 방법을 몰랐음.",
      action: "중소기업유통센터 동행축제 참여 + 공공조달 등록 + 자사 온라인몰 개설. 3가지 채널을 동시에 개척.",
      result: "7일간 동행축제에서 매출 20% 증가, 온라인 판매 60% 증가. 1년 후 대형마트 의존도 75%→45%로 분산 성공.",
    },
    primaryButton: "매출 구조 분석 시작하기",
    secondaryButton: "판로지원 프로그램 확인하기",
  },

  hr: {
    id: "hr",
    name: "인력·조직 병목형",
    emoji: "👥",
    color: "#8b5cf6",
    summary:
      "귀사의 핵심 병목은 '사람'입니다. 중소기업 인력 부족률은 2.8%(31만6천명)로 대기업(1.2%)의 2배 이상이며, 300인 미만 사업체의 미충원율은 8.7%입니다. 채용 어려움의 1위는 '지원자 자체 부족(53.2%)', 2위 '임금·복지 경쟁 불가(39.2%)'입니다.",
    sourceNote: "고용노동부 2024 인력부족 실태조사, KDI 중소기업 인력난 현황 보고서",
    currentState: [
      "필요한 인력을 뽑지 못하거나, 뽑아도 금방 퇴사",
      "대표에게 영업·관리·생산 업무가 과도하게 집중",
      "임금·복지에서 대기업과 경쟁이 안 됨 (보상의 미스매치)",
      "업무 매뉴얼·프로세스가 없어 사람이 바뀌면 혼란 발생",
    ],
    roadmap: [
      {
        step: 1,
        title: "대표 업무 분류 및 위임 구조 설계",
        description: "대표가 하는 모든 업무를 목록으로 작성. '반드시 내가 해야 하는 것'과 '맡길 수 있는 것'을 분류. 중소기업 82.6%가 인력 부족을 호소하지만, 구조 정리로 실질 필요 인력을 줄일 수 있음.",
      },
      {
        step: 2,
        title: "핵심 업무 매뉴얼화",
        description: "최소 3개 핵심 업무의 표준작업절차(SOP)를 만듭니다. 사람이 바뀌어도 업무가 돌아가는 구조가 먼저. 이것만으로 이직 시 충격을 50% 이상 줄일 수 있음.",
      },
      {
        step: 3,
        title: "비임금 보상 전략 수립",
        description: "임금 경쟁이 안 되면 비금전적 보상(유연근무, 성장 기회, 근무환경)으로 차별화. 청년 구직자의 22.6%가 '중소기업 부정적 이미지'를 기피 이유로 꼽음. 기업 브랜딩도 채용 전략.",
      },
    ],
    doNot: [
      "급한 마음에 검증 없이 즉흥 채용 (수습 비용이 더 큼)",
      "모든 것을 대표가 계속 직접 처리 (번아웃 위험)",
      "대기업과 임금으로만 경쟁하려 함 (이길 수 없는 게임)",
    ],
    doNow: [
      "대표 업무 목록 작성 + 위임 가능 업무 3개 선정",
      "가장 자주 반복하는 업무 1개를 매뉴얼로 문서화",
      "고용노동부 '일자리 함께하기' 지원금 확인 (인건비 지원)",
    ],
    checklist: [
      "직원별 역할과 책임이 문서로 정리되어 있다",
      "대표가 없어도 1주일은 회사가 돌아간다",
      "핵심 업무 3개 이상의 매뉴얼/SOP가 있다",
      "채용 공고를 상시 올려두는 채널이 있다",
      "퇴사 사유를 파악하는 절차가 있다 (퇴사 인터뷰 등)",
      "정부 인력 지원 프로그램을 1개 이상 활용 중이다",
    ],
    checkThreshold: 2,
    checkMessage: "2개 이하 체크 → 조직 구조 정리가 시급합니다",
    caseStory: {
      company: "직원 15명 정밀가공 제조업 (인천)",
      source: "고용노동부 일자리 함께하기 참여 기업 사례",
      situation: "숙련공 3명 퇴사 후 대체 인력을 6개월간 구하지 못함. 대표가 생산라인에 직접 투입되면서 영업 중단. 매출 40% 감소.",
      action: "핵심 공정 5개를 SOP로 문서화 + 일자리 함께하기 사업으로 인건비 50% 지원받아 신규 채용. 3개월 숙련 프로그램 운영.",
      result: "6개월 내 생산력 회복. 대표 생산라인 투입 0으로 감소. 영업 재개 후 매출 정상화. 이직률 50% 감소.",
    },
    primaryButton: "대표 업무 분류 시작하기",
    secondaryButton: "인력 지원사업 확인하기",
  },

  tech: {
    id: "tech",
    name: "기술·경쟁력 공백형",
    emoji: "🔧",
    color: "#10b981",
    summary:
      "귀사의 핵심 과제는 '기술 경쟁력'입니다. 중소기업의 디지털전환 애로 1위는 '전문인력 부족', 2위 '투자 여력 부족'입니다. 기술력은 있으나 시장에 전달되지 않거나, 기술 투자 자체가 부족한 상태입니다.",
    sourceNote: "중소기업기술정보진흥원 디지털전환 실태조사, KDI 기술혁신형 중소기업 현황 보고서",
    currentState: [
      "기술·제품의 차별점을 고객 언어로 설명하기 어려움",
      "R&D 투자 여력이 부족하거나, 투자 방향을 모름",
      "정부 기술개발 지원사업이 있다는 건 아는데 복잡해서 포기",
      "디지털 전환 필요성은 느끼지만 어디서부터 시작해야 할지 모름",
    ],
    roadmap: [
      {
        step: 1,
        title: "기술 경쟁력을 '고객 가치'로 번역",
        description: "기술 스펙이 아니라 '고객이 얻는 결과'를 기준으로 제품을 설명. '정밀도 0.01mm' 대신 '불량률 50% 감소'. 기술설명 자료를 고객 관점 1페이지로 재작성.",
      },
      {
        step: 2,
        title: "정부 R&D 지원사업 활용",
        description: "중소기업기술정보진흥원(TIPA)의 기술개발사업 활용. 중소기업 R&D 지원금은 연 수천억 규모이며, 기업당 최대 수억원 지원 가능. smtech.go.kr에서 현재 공모 확인.",
      },
      {
        step: 3,
        title: "단계별 디지털 전환",
        description: "한 번에 스마트팩토리가 아니라, ERP·회계 전산화 같은 기초부터. 중소기업 클라우드 서비스 보급사업(최대 400만원 지원)을 활용하면 초기 비용 부담 감소.",
      },
    ],
    doNot: [
      "기술 스펙 나열식 설명 자료 만들기",
      "투자 여력 없이 무리한 R&D (정부 지원부터 확인)",
      "유행 따라 AI·디지털 전환 추진 (우리 기업에 맞는 단계부터)",
    ],
    doNow: [
      "제품/기술 설명을 '고객이 얻는 결과' 1문장으로 정리",
      "smtech.go.kr에서 현재 신청 가능한 R&D 지원사업 확인",
      "중소기업 클라우드 서비스 지원사업(cloudsup.or.kr) 확인",
    ],
    checklist: [
      "우리 기술의 핵심 차별점을 비전문가에게 1분 내 설명할 수 있다",
      "최근 2년 내 R&D에 매출의 1% 이상을 투자했다",
      "정부 기술개발 지원사업에 1회 이상 신청해본 경험이 있다",
      "주요 경쟁사 대비 기술 우위/열위를 구체적으로 알고 있다",
      "특허·인증·시험성적서 등 객관적 신뢰 요소가 1개 이상 있다",
      "ERP·회계·재고 중 1개 이상 전산화되어 있다",
    ],
    checkThreshold: 2,
    checkMessage: "2개 이하 체크 → 기술 전략 재수립이 필요합니다",
    caseStory: {
      company: "연 매출 5억 바이오소재 제조업 (대전)",
      source: "중소기업기술정보진흥원 지원사업 우수사례",
      situation: "독보적 원천기술 보유. 하지만 기술 설명이 30분 이상 걸려 투자자·고객 미팅에서 번번이 실패. R&D 비용은 자비로 충당하며 자금 압박.",
      action: "TIPA 기술개발사업으로 R&D 비용 70% 지원 확보 + 기술 설명을 '고객 결과 중심' 3문장으로 재구성 + 1페이지 기술소개서 제작.",
      result: "투자 미팅 통과율 3배 상승. 시리즈A 투자 유치 성공. 기술이전 계약 2건 체결. R&D 비용 부담 70% 감소.",
    },
    primaryButton: "기술 경쟁력 점검 시작하기",
    secondaryButton: "R&D 지원사업 확인하기",
  },

  funding: {
    id: "funding",
    name: "자금·현금흐름 위기형",
    emoji: "💰",
    color: "#ef4444",
    summary:
      "귀사의 가장 시급한 문제는 '자금'입니다. KBIZ 조사에 따르면 중소기업 40%가 전년 대비 자금사정이 악화됐다고 응답했으며, 주 원인은 판매부진(59.0%), 원부자재 가격 상승(51.5%), 인건비 상승(33.0%)입니다.",
    sourceNote: "KBIZ 중소기업중앙회 2025 금융이용 및 애로실태 보고서",
    currentState: [
      "운영자금 확보가 가장 시급한 과제",
      "판매 부진과 원가 상승이 동시에 자금을 압박",
      "금융기관 대출 조건 충족이 어렵거나 금리 부담이 큼",
      "정부 정책자금이 있다는 건 알지만 절차가 복잡",
    ],
    roadmap: [
      {
        step: 1,
        title: "현금흐름표 작성 및 위기 수준 판단",
        description: "월별 수입·지출을 정리하고, '현재 속도로 몇 개월 버틸 수 있는지' 파악. 3개월 미만이면 긴급 조치가 필요합니다. 중소기업의 40%가 폐업 시 평균 부채 1억236만원.",
      },
      {
        step: 2,
        title: "정부 정책자금 우선 확인",
        description: "중소기업진흥공단 정책자금(저금리), 소상공인시장진흥공단 지원, 신용보증기금/기술보증기금 보증 순으로 확인. 51.4%의 중소기업이 새정부 금융정책에 긍정적 전망.",
      },
      {
        step: 3,
        title: "비용 구조 재점검",
        description: "고정비(임대료, 인건비)와 변동비(원자재)를 분리. 즉시 줄일 수 있는 비용 3가지를 찾고, 매출 대비 원가율이 업종 평균을 초과하는지 확인.",
      },
    ],
    doNot: [
      "고금리 사채·카드론에 의존 (악순환의 시작)",
      "자금 문제를 숨기고 혼자 해결하려 함 (조기 상담이 핵심)",
      "매출 회복 없이 대출만 늘리기 (근본 원인 해결 필요)",
    ],
    doNow: [
      "이번 달 현금흐름표 작성 (수입-지출-잔액)",
      "중소기업진흥공단 정책자금 신청 자격 확인 (kosmes.or.kr)",
      "소상공인 재기지원 프로그램 확인 (희망리턴패키지 등)",
    ],
    checklist: [
      "월별 현금흐름(수입-지출)을 파악하고 있다",
      "3개월 이상의 운영자금이 확보되어 있다",
      "정부 정책자금(중진공, 신보, 기보)을 1개 이상 활용했다",
      "매출 대비 원가율을 정확히 알고 있다",
      "금융기관 대출 조건과 금리를 비교해본 적이 있다",
      "비상시 줄일 수 있는 비용 항목을 파악하고 있다",
    ],
    checkThreshold: 2,
    checkMessage: "2개 이하 체크 → 자금 관리 체계 수립이 시급합니다",
    caseStory: {
      company: "연 매출 8억 의류 제조업 (서울)",
      source: "중소기업진흥공단 정책자금 활용 사례",
      situation: "원자재 가격 40% 상승 + 주요 거래처 결제일 60일→90일 연장. 운영자금 고갈로 직원 급여 지연 위기. 시중 은행 대출은 높은 금리 부담.",
      action: "중진공 긴급경영안정자금 3억원 확보(금리 2%대) + 거래처와 결제조건 재협상 + 원자재 공동구매 협동조합 참여로 원가 15% 절감.",
      result: "자금 위기 해소. 운영자금 6개월분 확보. 원가율 개선으로 영업이익률 5%p 상승. 폐업 위기에서 흑자 전환.",
    },
    primaryButton: "현금흐름 점검 시작하기",
    secondaryButton: "정책자금 자격 확인하기",
  },

  lost: {
    id: "lost",
    name: "방향·전략 부재형",
    emoji: "🧭",
    color: "#6366f1",
    summary:
      "귀사의 근본 과제는 '방향 설정'입니다. 문제가 여러 영역에 걸쳐 있고, 어디서부터 시작해야 할지 모르는 상태입니다. 소상공인의 40%가 창업 3년 내 폐업하며, 주된 원인은 방향 없는 운영입니다. 정부지원을 활용하려 해도 '어떤 지원이 있는지 모름'이 가장 큰 장벽입니다.",
    sourceNote: "소상공인시장진흥공단 2025 폐업실태조사 (영업 3년 미만 폐업 40%), 중소벤처기업부 비즈니스지원단 상담 통계",
    currentState: [
      "해야 할 건 많은데 우선순위가 불명확",
      "여러 가지를 시도했지만 뚜렷한 성과가 없음",
      "정부 지원사업이 있다고는 들었지만 복잡해서 시도 못함",
      "혼자 판단하기 어렵고, 객관적 시각이 필요한 상태",
    ],
    roadmap: [
      {
        step: 1,
        title: "현재 상태 1페이지 정리",
        description: "매출, 고객, 비용, 인력, 기술 현황을 A4 1장에 정리. '정리하는 행위 자체'가 방향을 잡는 첫 단계. 대부분의 경영 혼란은 현황 파악 부재에서 시작.",
      },
      {
        step: 2,
        title: "무료 전문가 상담 활용",
        description: "중소벤처기업부 비즈니스지원단(smes.go.kr/bizlink) 무료 상담을 받으세요. 경영·기술·노무·세무 등 분야별 전문가가 배정됩니다. '진단→도출→컨설팅→신청' 4단계 구조.",
      },
      {
        step: 3,
        title: "3개월 단기 목표 설정",
        description: "12개월 계획이 아닌, 3개월 안에 달성할 수 있는 구체적 목표 1개. '매출 10% 증가'가 아니라 '신규 거래처 2곳 확보' 수준의 측정 가능한 목표.",
      },
    ],
    doNot: [
      "불안감에 이것저것 동시에 시도 (집중력만 분산)",
      "다른 회사와 비교하며 조급해하기 (상황이 다 다릅니다)",
      "도움 요청을 망설이기 (무료 전문가 상담이 있습니다)",
    ],
    doNow: [
      "회사 현황 A4 1장 정리 (매출, 고객 수, 직원 수, 주요 비용)",
      "비즈니스지원단 무료 상담 신청 (smes.go.kr/bizlink)",
      "이번 달 안에 달성할 수 있는 작은 목표 1개 설정",
    ],
    checklist: [
      "회사의 현재 상태를 A4 1장으로 설명할 수 있다",
      "이번 분기의 구체적 목표가 있다",
      "지금 하지 않아도 될 일을 구분하고 있다",
      "정부 지원사업을 검색해본 경험이 있다",
      "경영 관련 외부 상담을 받아본 적이 있다",
    ],
    checkThreshold: 2,
    checkMessage: "2개 이하 체크 → 외부 전문가 도움이 필요합니다",
    caseStory: {
      company: "창업 2년차 온라인 커머스 (부산)",
      source: "중소벤처기업부 비즈니스지원단 상담 사례 기반",
      situation: "스마트스토어, 자사몰, 라이브커머스, 오프라인 팝업을 동시 진행. 모두 중간 성과. 월 매출 3천만원 정체. 대표 혼자 모든 채널 관리.",
      action: "비즈니스지원단 상담으로 현황 정리 → 가장 매출 높은 스마트스토어에 3개월 집중 결정. 나머지 채널 중단. 주력 상품 3개로 축소.",
      result: "3개월 후 스마트스토어 매출 3배 성장. 집중하니 고객 데이터가 쌓여 다음 전략이 보이기 시작. 6개월 후 자사몰 재오픈.",
    },
    primaryButton: "현재 상태 정리 시작하기",
    secondaryButton: "무료 전문가 상담 신청하기",
  },

  // marketing은 revenue 내 하위 유형으로 통합. 별도 진입 시 revenue로 리다이렉트.
  marketing: {
    id: "marketing",
    name: "마케팅·브랜딩 기반 미정립형",
    emoji: "📢",
    color: "#3b82f6",
    summary:
      "귀사의 핵심 과제는 '외부에 회사를 어떻게 알릴 것인가'입니다. 기술이나 제품은 있으나, 고객에게 전달되는 구조가 부족합니다. 중소기업의 마케팅 애로 1위는 '무엇을 해야 할지 모르겠다'이며, 전담 인력 부재와 예산 부족이 뒤따릅니다.",
    sourceNote: "중소기업 실태조사 마케팅 역량 부문, KBIZ 조사 '신규거래처 발굴이 최우선 경영전략(47.6%)'",
    currentState: [
      "회사/제품을 한 문장으로 설명하기 어려움",
      "홈페이지·소개서·SNS의 메시지가 일관성이 없음",
      "마케팅을 해야 한다는 건 알지만, 뭘 먼저 해야 할지 모름",
      "전담 인력이 없어 대표가 겸임하거나 아예 안 하는 상태",
    ],
    roadmap: [
      {
        step: 1,
        title: "핵심 메시지 1문장 정리",
        description: "'우리는 [누구]를 위해 [어떤 문제]를 [이렇게] 해결한다' 형식으로 1문장 완성. 이 1문장이 홈페이지, 소개서, 명함, 영업 멘트의 기반이 됩니다.",
      },
      {
        step: 2,
        title: "외부 설명용 자료 1종 집중 완성",
        description: "홈페이지 OR 회사소개서 OR 제품 상세페이지 중 1개만 먼저. 중소기업 47.6%가 '신규거래처 발굴'을 최우선 과제로 꼽음. 설명 자료 없이는 새 거래처 발굴이 불가.",
      },
      {
        step: 3,
        title: "무료/저비용 노출 채널 1개 확보",
        description: "네이버 스마트플레이스, 구글 비즈니스 프로필, 업종별 B2B 플랫폼 중 1개에 등록. 돈 안 드는 온라인 존재감 확보가 첫 걸음.",
      },
    ],
    doNot: [
      "유행 따라 SNS·유튜브부터 시작 (메시지 정리가 먼저)",
      "비싼 마케팅 대행사에 바로 의뢰 (방향도 없이 비용만 증가)",
      "모든 채널에 동시에 노출하려 함 (1개 채널 집중이 효과적)",
    ],
    doNow: [
      "핵심 메시지 1문장 완성하기",
      "회사소개서 또는 홈페이지 메인 카피 수정",
      "네이버 스마트플레이스 또는 구글 비즈니스 프로필 등록",
    ],
    checklist: [
      "우리 회사를 1문장으로 설명할 수 있다",
      "고객이 우리를 검색했을 때 찾을 수 있는 온라인 페이지가 있다",
      "회사소개서 또는 제품소개서가 최근 6개월 내 업데이트됐다",
      "우리 고객이 누구인지 구체적으로 정의되어 있다",
      "'왜 우리여야 하는가'에 대한 답이 준비되어 있다",
      "마케팅에 월 예산이 (소액이라도) 배정되어 있다",
      "마케팅 성과를 측정하는 지표가 1개 이상 있다",
    ],
    checkThreshold: 3,
    checkMessage: "3개 이하 체크 → 마케팅 기반 정리가 시급합니다",
    caseStory: {
      company: "연 매출 7억 산업용 부품 제조업 (경남)",
      source: "중소기업유통센터 마케팅 지원사업 참여 사례",
      situation: "20년간 기술력으로 승부. 하지만 주요 고객 은퇴·폐업 후 신규 거래처 발굴 실패. 홈페이지는 10년 전 제작. 소개서 없음. '좋은 기술인데 왜 안 팔리지' 상태.",
      action: "핵심 메시지를 '불량률 0.01% 이하, 납품 지연 0건' 1문장으로 정리. 1페이지 소개서 제작 + B2B 플랫폼 3곳 등록 + 스마트플레이스 등록.",
      result: "3개월 내 B2B 플랫폼에서 문의 15건 유입. 그 중 3곳과 계약 체결. 연 매출 2억원 추가 확보. 온라인 존재감만으로 신규 거래처 발굴에 성공.",
    },
    primaryButton: "핵심 메시지 정리 시작하기",
    secondaryButton: "무료 노출 채널 확인하기",
  },
};
