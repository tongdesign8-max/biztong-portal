// 유형별 실행 가이드 데이터 — 실제 정부 지원사업 링크 포함

export interface ActionStep {
  title: string;
  timeEstimate: string;
  tasks: { text: string; detail?: string }[];
}

export interface Resource {
  name: string;
  org: string;
  url: string;
  desc: string;
  tag: string;
}

export interface ActionGuide {
  typeId: string;
  typeName: string;
  emoji: string;
  color: string;
  pageTitle: string;
  weekPlan: ActionStep[];
  resources: Resource[];
  worksheetQuestions: string[];
  nextStepMessage: string;
}

export const actionGuides: Record<string, ActionGuide> = {
  revenue: {
    typeId: "revenue",
    typeName: "매출·시장 구조 문제형",
    emoji: "📉",
    color: "#f59e0b",
    pageTitle: "매출 구조 분석 실행 가이드",
    weekPlan: [
      {
        title: "1주차: 현황 파악",
        timeEstimate: "약 2~3시간",
        tasks: [
          { text: "최근 12개월 매출 데이터를 고객별로 분류하기", detail: "엑셀이나 노트에 '고객명 / 월별 매출액 / 비율'로 정리" },
          { text: "상위 3개 거래처의 매출 비중 계산하기", detail: "70% 이상이면 '의존도 위험' 단계" },
          { text: "최근 6개월간 신규 고객이 몇 명인지 세기", detail: "0명이면 유입 경로 자체가 없는 것" },
        ],
      },
      {
        title: "2주차: 강점 재발견",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "기존 고객 3명에게 전화해서 질문하기", detail: "'저희를 선택한 이유가 뭐였나요?' — 이 답이 마케팅 메시지" },
          { text: "가장 수익률 높은 제품/서비스 TOP 3 뽑기" },
          { text: "경쟁사 대비 우리만의 차별점 1문장으로 정리" },
        ],
      },
      {
        title: "3주차: 채널 확보",
        timeEstimate: "약 3시간",
        tasks: [
          { text: "중소기업유통센터 판로지원 프로그램 신청 여부 확인" },
          { text: "공공조달(나라장터) 등록 가능 여부 확인" },
          { text: "B2B 플랫폼 1곳 이상 입점/등록", detail: "업종에 맞는 플랫폼 선택 (코머신, 바이코리아, 트레이드코리아 등)" },
        ],
      },
      {
        title: "4주차: 실행 시작",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "신규 타겟 고객 리스트 10곳 작성" },
          { text: "연락 또는 제안서 발송 시작 (주 3건 목표)" },
          { text: "1개월 후 매출 변화 기록 시작" },
        ],
      },
    ],
    resources: [
      { name: "중소기업유통센터 판로지원", org: "중소기업유통센터", url: "https://www.sbdc.or.kr", desc: "동행축제, 온라인 판로개척, 공공판로 지원", tag: "판로" },
      { name: "나라장터 (공공조달)", org: "조달청", url: "https://www.g2b.go.kr", desc: "정부·공공기관 물품 납품 등록", tag: "판로" },
      { name: "바이코리아", org: "KOTRA", url: "https://www.buykorea.org", desc: "해외 바이어 연결, 수출 판로 지원", tag: "수출" },
      { name: "비즈니스지원단 상담", org: "중소벤처기업부", url: "https://www.smes.go.kr/bizlink", desc: "경영·마케팅·판로 무료 전문가 상담", tag: "상담" },
      { name: "소상공인 온라인 진출 지원", org: "소상공인시장진흥공단", url: "https://www.semas.or.kr", desc: "온라인 판매 채널 구축 지원", tag: "온라인" },
    ],
    worksheetQuestions: [
      "우리 회사의 상위 3개 거래처와 각각의 매출 비중은?",
      "최근 6개월간 신규 고객은 몇 명이고, 어떤 경로로 유입되었나?",
      "가장 수익률 높은 제품/서비스 TOP 3은?",
      "기존 고객이 우리를 선택한 가장 큰 이유는?",
      "지금 당장 연락할 수 있는 잠재 고객 10곳은?",
    ],
    nextStepMessage: "매출 구조를 파악하면 '어디에 집중해야 하는지'가 보입니다. 한 달 뒤 이 워크시트를 다시 확인해보세요.",
  },

  hr: {
    typeId: "hr",
    typeName: "인력·조직 병목형",
    emoji: "👥",
    color: "#8b5cf6",
    pageTitle: "조직 구조 개선 실행 가이드",
    weekPlan: [
      {
        title: "1주차: 대표 업무 분류",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "이번 주 내가 한 모든 업무를 목록으로 작성", detail: "30분 단위로 기록하면 가장 정확" },
          { text: "'반드시 내가 해야 하는 것'과 '맡길 수 있는 것' 분류" },
          { text: "가장 먼저 위임할 업무 3가지 선정" },
        ],
      },
      {
        title: "2주차: 핵심 업무 매뉴얼화",
        timeEstimate: "약 3시간",
        tasks: [
          { text: "위임할 업무 중 1개를 SOP(표준작업절차)로 문서화", detail: "누가 읽어도 따라할 수 있게. A4 1~2장이면 충분" },
          { text: "담당자에게 SOP 기반으로 인수인계" },
          { text: "1주일간 결과 확인 후 수정" },
        ],
      },
      {
        title: "3주차: 채용·인력 전략",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "현재 가장 필요한 포지션 1개 정의 (역할, 자격, 조건)" },
          { text: "고용노동부 인력 지원사업 확인 (일자리 함께하기 등)" },
          { text: "워크넷·사람인에 채용공고 상시 등록" },
        ],
      },
      {
        title: "4주차: 구조 점검",
        timeEstimate: "약 1시간",
        tasks: [
          { text: "대표 업무 부담이 줄었는지 체크 (위임 전후 비교)" },
          { text: "직원 피드백 수렴 (간단한 1:1 면담 10분)" },
          { text: "다음 분기 위임할 업무 추가 선정" },
        ],
      },
    ],
    resources: [
      { name: "일자리 함께하기 지원사업", org: "고용노동부", url: "https://www.moel.go.kr", desc: "신규 채용 시 인건비 일부 지원", tag: "채용" },
      { name: "워크넷 채용공고", org: "한국고용정보원", url: "https://www.work.go.kr", desc: "무료 채용공고 등록, 구직자 매칭", tag: "채용" },
      { name: "중소기업 인력지원 종합센터", org: "중소벤처기업부", url: "https://www.sbiz.or.kr", desc: "중소기업 맞춤형 인력 매칭", tag: "인력" },
      { name: "비즈니스지원단 노무상담", org: "중소벤처기업부", url: "https://www.smes.go.kr/bizlink", desc: "인사·노무·조직 무료 전문가 상담", tag: "상담" },
      { name: "청년내일채움공제", org: "고용노동부", url: "https://www.work.go.kr/youngtomorrow", desc: "청년 채용 시 정부 공동 적립 지원", tag: "채용" },
    ],
    worksheetQuestions: [
      "이번 주 내가 직접 한 업무 목록은? (최소 10개)",
      "그 중 '나만 할 수 있는 것'은 몇 개인가?",
      "가장 먼저 위임하고 싶은 업무 3가지는?",
      "현재 가장 시급한 채용 포지션은?",
      "직원이 퇴사하는 가장 큰 이유는 무엇이라고 생각하나?",
    ],
    nextStepMessage: "사람 문제는 대부분 구조 문제입니다. 대표가 할 일을 줄이는 것이 회사를 키우는 가장 빠른 방법입니다.",
  },

  tech: {
    typeId: "tech",
    typeName: "기술·경쟁력 공백형",
    emoji: "🔧",
    color: "#10b981",
    pageTitle: "기술 경쟁력 강화 실행 가이드",
    weekPlan: [
      {
        title: "1주차: 기술 번역",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "우리 기술/제품의 핵심 차별점을 고객 언어로 재작성", detail: "'정밀도 0.01mm' → '불량률 50% 감소'처럼 결과 중심으로" },
          { text: "기술 소개를 1페이지로 압축", detail: "고객이 30초 안에 이해할 수 있어야 함" },
          { text: "경쟁사 3곳과 기술 비교표 작성" },
        ],
      },
      {
        title: "2주차: 신뢰 자산 점검",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "보유 특허·인증·시험성적서 목록 정리" },
          { text: "부족한 신뢰 요소 확인 (필요한 인증이 없는지)" },
          { text: "고객 후기·납품 실적을 정리하여 레퍼런스 자료 제작" },
        ],
      },
      {
        title: "3주차: R&D 지원사업 탐색",
        timeEstimate: "약 3시간",
        tasks: [
          { text: "smtech.go.kr에서 현재 공모 중인 R&D 지원사업 검색" },
          { text: "우리 기업에 맞는 사업 2~3개 선별" },
          { text: "지원 요건 충족 여부 확인 및 신청 준비" },
        ],
      },
      {
        title: "4주차: 디지털 기초 점검",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "ERP/회계/재고 중 전산화 안 된 영역 파악" },
          { text: "클라우드 서비스 지원사업(cloudsup.or.kr) 확인" },
          { text: "가장 시급한 디지털화 영역 1개 선정 및 도입 검토" },
        ],
      },
    ],
    resources: [
      { name: "중소기업 기술개발사업", org: "중소기업기술정보진흥원(TIPA)", url: "https://www.smtech.go.kr", desc: "R&D 비용 최대 70% 지원", tag: "R&D" },
      { name: "클라우드 서비스 지원", org: "중소벤처기업부", url: "https://www.cloudsup.or.kr", desc: "클라우드 서비스 도입 비용 최대 400만원 지원", tag: "디지털" },
      { name: "스마트공장 지원사업", org: "스마트제조혁신추진단", url: "https://www.smart-factory.kr", desc: "제조업 스마트팩토리 구축 지원", tag: "제조" },
      { name: "기술보증기금", org: "기술보증기금", url: "https://www.kibo.or.kr", desc: "기술 평가 기반 보증·대출 지원", tag: "자금" },
      { name: "특허 전략 지원", org: "한국발명진흥회", url: "https://www.kipa.org", desc: "IP 전략 수립, 특허 출원 비용 지원", tag: "특허" },
    ],
    worksheetQuestions: [
      "우리 기술의 핵심 차별점을 고객 언어 1문장으로 표현하면?",
      "경쟁사 대비 확실한 우위 영역은?",
      "보유 중인 특허·인증은 몇 건인가?",
      "R&D에 연 매출의 몇 %를 투자하고 있나?",
      "디지털 전환에서 가장 시급한 영역은?",
    ],
    nextStepMessage: "기술력은 '보유'가 아니라 '전달'되어야 가치입니다. 고객이 이해하는 언어로 바꾸는 것부터 시작하세요.",
  },

  funding: {
    typeId: "funding",
    typeName: "자금·현금흐름 위기형",
    emoji: "💰",
    color: "#ef4444",
    pageTitle: "자금 관리 실행 가이드",
    weekPlan: [
      {
        title: "이번 주 즉시: 현금흐름 파악",
        timeEstimate: "약 2시간 (긴급)",
        tasks: [
          { text: "이번 달 현금 수입·지출 전체 목록 작성", detail: "통장 내역 기준으로. 정확하지 않아도 됨, 큰 그림 파악이 목적" },
          { text: "향후 3개월 예상 수입·지출 추정", detail: "현재 속도로 몇 개월 버틸 수 있는지 계산" },
          { text: "즉시 줄일 수 있는 비용 3가지 찾기" },
        ],
      },
      {
        title: "1~2주차: 정책자금 탐색",
        timeEstimate: "약 3시간",
        tasks: [
          { text: "중소기업진흥공단 정책자금 신청 자격 확인 (kosmes.or.kr)" },
          { text: "신용보증기금/기술보증기금 보증 가능 여부 확인" },
          { text: "소상공인시장진흥공단 긴급 지원 프로그램 확인" },
        ],
      },
      {
        title: "3주차: 구조적 개선",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "매출 대비 원가율 계산 (업종 평균과 비교)" },
          { text: "거래처 결제조건 재검토 (결제일 단축 협상 가능 여부)" },
          { text: "고정비(임대료, 인건비) 대비 매출 비율 점검" },
        ],
      },
      {
        title: "4주차: 안전장치 구축",
        timeEstimate: "약 1시간",
        tasks: [
          { text: "월별 현금흐름 관리 시트 만들기 (엑셀 템플릿 활용)" },
          { text: "비상 자금 확보 목표 설정 (운영비 3개월분)" },
          { text: "분기별 재무 점검 일정 캘린더에 등록" },
        ],
      },
    ],
    resources: [
      { name: "중진공 정책자금", org: "중소기업진흥공단", url: "https://www.kosmes.or.kr", desc: "저금리 정책자금 (긴급경영안정, 혁신성장 등)", tag: "자금" },
      { name: "신용보증기금", org: "신용보증기금", url: "https://www.kodit.co.kr", desc: "담보 없이 신용보증서로 대출 가능", tag: "보증" },
      { name: "기술보증기금", org: "기술보증기금", url: "https://www.kibo.or.kr", desc: "기술력 기반 보증 지원", tag: "보증" },
      { name: "소상공인 정책자금", org: "소상공인시장진흥공단", url: "https://www.semas.or.kr", desc: "소상공인 전용 저금리 대출", tag: "자금" },
      { name: "희망리턴패키지", org: "소상공인시장진흥공단", url: "https://www.semas.or.kr", desc: "폐업 위기 소상공인 재기 지원 (컨설팅+자금)", tag: "재기" },
      { name: "비즈니스지원단 재무상담", org: "중소벤처기업부", url: "https://www.smes.go.kr/bizlink", desc: "재무·세무 무료 전문가 상담", tag: "상담" },
    ],
    worksheetQuestions: [
      "이번 달 총 수입과 총 지출은 각각 얼마인가?",
      "현재 속도로 몇 개월간 운영이 가능한가?",
      "가장 큰 고정비 항목 TOP 3은?",
      "거래처 평균 결제일(외상 기간)은 며칠인가?",
      "지금 당장 줄일 수 있는 비용 항목은?",
    ],
    nextStepMessage: "자금 위기는 빨리 인정하고 빨리 움직이는 게 최선입니다. 무료 정책자금 상담부터 시작하세요.",
  },

  lost: {
    typeId: "lost",
    typeName: "방향·전략 부재형",
    emoji: "🧭",
    color: "#6366f1",
    pageTitle: "방향 설정 실행 가이드",
    weekPlan: [
      {
        title: "1주차: 현황 A4 1장 정리",
        timeEstimate: "약 1시간",
        tasks: [
          { text: "다음 항목을 A4 1장에 적기: 월 매출, 고객 수, 직원 수, 주요 비용, 지금 하고 있는 일" },
          { text: "지난 1년간 시도한 것들 목록 + 각각의 결과", detail: "성과 없던 것은 솔직하게 '실패'로 표시" },
          { text: "지금 당장 멈춰도 되는 일 3가지 선정" },
        ],
      },
      {
        title: "2주차: 외부 시각 확보",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "비즈니스지원단 무료 상담 신청 (smes.go.kr/bizlink)" },
          { text: "상담 전 준비물: 1주차에 만든 A4 현황표" },
          { text: "상담에서 받은 조언 핵심 3가지 정리" },
        ],
      },
      {
        title: "3주차: 3개월 목표 설정",
        timeEstimate: "약 1시간",
        tasks: [
          { text: "3개월 후 달성할 구체적 목표 1개 설정", detail: "'매출 증대'가 아니라 '신규 거래처 2곳 확보'처럼 측정 가능하게" },
          { text: "그 목표를 위해 이번 달 할 일 3가지로 분해" },
          { text: "나머지는 전부 '안 할 일' 목록에 넣기" },
        ],
      },
      {
        title: "4주차: 실행 + 점검",
        timeEstimate: "매주 30분",
        tasks: [
          { text: "매주 금요일 30분: '이번 주 한 일 / 다음 주 할 일' 기록" },
          { text: "3개월 목표 대비 진행률 체크" },
          { text: "방향이 맞는지 월 1회 재검토 (혼자 or 상담)" },
        ],
      },
    ],
    resources: [
      { name: "비즈니스지원단 경영상담", org: "중소벤처기업부", url: "https://www.smes.go.kr/bizlink", desc: "경영·기술·마케팅 무료 전문가 상담", tag: "상담" },
      { name: "소상공인 경영개선 지원", org: "소상공인시장진흥공단", url: "https://www.semas.or.kr", desc: "경영 컨설팅 및 교육 지원", tag: "컨설팅" },
      { name: "K-Startup 창업지원", org: "창업진흥원", url: "https://www.k-startup.go.kr", desc: "창업 초기 기업 종합 지원 (멘토링, 자금, 공간)", tag: "창업" },
      { name: "기업마당", org: "중소벤처기업부", url: "https://www.bizinfo.go.kr", desc: "정부 지원사업 통합 검색 포털", tag: "검색" },
      { name: "경영혁신 바우처", org: "중소벤처기업부", url: "https://www.mss.go.kr", desc: "경영 컨설팅 비용 최대 70% 지원", tag: "컨설팅" },
    ],
    worksheetQuestions: [
      "현재 회사의 월 매출, 고객 수, 직원 수는?",
      "지난 1년간 시도한 것들과 각각의 결과는?",
      "지금 당장 멈춰도 되는 일 3가지는?",
      "3개월 후 달성하고 싶은 구체적 목표 1개는?",
      "그 목표를 위해 이번 주 할 수 있는 가장 작은 행동 1개는?",
    ],
    nextStepMessage: "방향이 없는 상태에서 가장 좋은 첫 걸음은 '현황 정리'입니다. 정리하면 보입니다.",
  },

  marketing: {
    typeId: "marketing",
    typeName: "마케팅·브랜딩 기반 미정립형",
    emoji: "📢",
    color: "#3b82f6",
    pageTitle: "마케팅 기반 구축 실행 가이드",
    weekPlan: [
      {
        title: "1주차: 핵심 메시지 정리",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "'우리는 [누구]를 위해 [어떤 문제]를 [이렇게] 해결한다' 1문장 완성" },
          { text: "고객 3명에게 '왜 저희를 선택하셨나요?' 전화/문자로 질문", detail: "고객의 답이 진짜 마케팅 메시지" },
          { text: "경쟁사 홈페이지 3곳의 메인 카피 벤치마킹" },
        ],
      },
      {
        title: "2주차: 기본 자료 1종 제작",
        timeEstimate: "약 3시간",
        tasks: [
          { text: "회사소개서 OR 제품 상세페이지 1종 집중 제작", detail: "둘 다가 아닌 하나만. 완성도가 중요" },
          { text: "소개서에 반드시 포함: 핵심 메시지 + 고객 후기 + 차별점" },
          { text: "디자인보다 내용이 먼저. 깔끔한 PPT/PDF면 충분" },
        ],
      },
      {
        title: "3주차: 온라인 존재감 확보",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "네이버 스마트플레이스 OR 구글 비즈니스 프로필 등록" },
          { text: "업종별 B2B 플랫폼 1곳 프로필 등록" },
          { text: "기존 홈페이지가 있다면 메인 카피만이라도 수정" },
        ],
      },
      {
        title: "4주차: 첫 번째 성과 만들기",
        timeEstimate: "약 2시간",
        tasks: [
          { text: "새로 만든 소개서로 잠재 고객 5곳에 제안" },
          { text: "온라인 등록 후 유입 문의가 있는지 확인" },
          { text: "효과 있는 채널에 집중하고, 나머지는 보류" },
        ],
      },
    ],
    resources: [
      { name: "네이버 스마트플레이스", org: "네이버", url: "https://new-m.place.naver.com", desc: "무료 사업장 등록, 네이버 검색 노출", tag: "온라인" },
      { name: "중소기업 마케팅 지원", org: "중소기업유통센터", url: "https://www.sbdc.or.kr", desc: "온라인 마케팅, 홈페이지 제작 지원", tag: "마케팅" },
      { name: "콘텐츠 제작 지원", org: "소상공인시장진흥공단", url: "https://www.semas.or.kr", desc: "소상공인 온라인 콘텐츠 제작비 지원", tag: "콘텐츠" },
      { name: "비즈니스지원단 마케팅상담", org: "중소벤처기업부", url: "https://www.smes.go.kr/bizlink", desc: "마케팅·브랜딩 무료 전문가 상담", tag: "상담" },
    ],
    worksheetQuestions: [
      "우리 회사를 1문장으로 설명하면?",
      "고객이 우리를 선택하는 가장 큰 이유는?",
      "온라인에서 우리 회사를 검색하면 뭐가 나오나?",
      "현재 가지고 있는 마케팅 자료(소개서, 홈페이지 등)는?",
      "가장 먼저 도달하고 싶은 고객은 누구인가?",
    ],
    nextStepMessage: "마케팅의 시작은 광고가 아니라 '우리가 누구인지 정리하는 것'입니다. 1문장부터 시작하세요.",
  },
};
