export type Locale = "ko" | "en";
export type ProjectStatus = "prototype" | "research" | "ongoing" | "review" | "public";
export type Project = {
  id: string; slug: string; titleKo: string; titleEn: string; summaryKo: string;
  summaryEn: string; category: string; status: ProjectStatus; tech: string[];
  repoId?: number; pushedAt?: string; branch?: string; commit?: { sha: string; title: string };
  originalDescription?: string; repoDescription?: string;
  href?: string; demo?: string; published: boolean; sortOrder: number; year: number; accent: string;
};

export type Achievement = {
  id: string; year: number; date: string | null; dateKo: string; dateEn: string;
  kind: "award" | "competition"; kindKo: string; kindEn: string;
  titleKo: string; titleEn: string; detailKo: string; detailEn: string;
  resultKo: string; resultEn: string; href?: string;
  evidence: "official" | "mixed" | "provided";
};

export const achievements: Achievement[] = [
  {
    id: "whitehat-2026-qualifier", year: 2026, date: "2026-11-07", dateKo: "11.07", dateEn: "NOV 07",
    kind: "competition", kindKo: "청소년부 예선 · 1인 팀", kindEn: "Youth Qualifier · Solo Team",
    titleKo: "WHITEHAT 2026 예선", titleEn: "WHITEHAT 2026 Qualifier",
    detailKo: "청소년부 · 1인 팀 참가 · 온라인",
    detailEn: "Youth Division · One-person team · Online",
    resultKo: "25위", resultEn: "25th", href: "https://whitehat2026.kr/", evidence: "mixed",
  },
  {
    id: "gifted-security-2026-team", year: 2026, date: "2026-10-31", dateKo: "10.31", dateEn: "OCT 31",
    kind: "competition", kindKo: "단체전 · 본선", kindEn: "Team · Final",
    titleKo: "[KERIS] 제12회 AI 정보보호 영재교육원 정보보안 경진대회 단체전",
    titleEn: "12th AI & Information Security Gifted Education Competition — Team Final",
    detailKo: "팀 메밀소바 · 12팀 참가", detailEn: "Team Memil Soba · 12 teams",
    resultKo: "4위", resultEn: "4th", href: "https://dreamhack.io/ctf/870", evidence: "official",
  },
  {
    id: "gifted-security-2026-yeongnam", year: 2026, date: "2026-10-24", dateKo: "10.24", dateEn: "OCT 24",
    kind: "competition", kindKo: "영남권 예선 · 개인", kindEn: "Yeongnam Qualifier · Individual",
    titleKo: "[영남권] 제12회 정보보호 영재교육원 정보보안 경진대회 예선전",
    titleEn: "12th Information Security Gifted Education Competition — Yeongnam Qualifier",
    detailKo: "Dreamhack Chiwon · 47명 참가", detailEn: "Dreamhack Chiwon · 47 participants",
    resultKo: "6위", resultEn: "6th", href: "https://dreamhack.io/ctf/869", evidence: "official",
  },
  {
    id: "phishing-mail-2026", year: 2026, date: null, dateKo: "2026", dateEn: "2026",
    kind: "award", kindKo: "고등부 · 단체", kindEn: "High School · Team",
    titleKo: "2026년 제6회 해킹메일 공격 아이디어 경진대회", titleEn: "2026 6th Phishing Email Attack Idea Competition",
    detailKo: "고등부 · 팀 김곽강김 · 대구대학교 AI·정보보호영재교육원",
    detailEn: "High School Division · Team 김곽강김 · Daegu University",
    resultKo: "우수상", resultEn: "Excellence", evidence: "provided",
  },
  {
    id: "gifted-security-2025-team", year: 2025, date: "2025-11", dateKo: "11월", dateEn: "NOV",
    kind: "competition", kindKo: "단체전", kindEn: "Team Division",
    titleKo: "제11회 교육부 정보보호 영재교육원 정보보안 경진대회 단체전",
    titleEn: "11th Ministry of Education Information Security Gifted Education Competition — Team Division",
    detailKo: "팀 마침표", detailEn: "Team 마침표", resultKo: "4등", resultEn: "4th", evidence: "provided",
  },
  {
    id: "gifted-security-2025-yeongnam", year: 2025, date: "2025-10", dateKo: "10월", dateEn: "OCT",
    kind: "competition", kindKo: "영남권 예선 · 개인", kindEn: "Yeongnam Qualifier · Individual",
    titleKo: "제11회 교육부 정보보호 영재교육원 정보보안 경진대회 개인전",
    titleEn: "11th Ministry of Education Information Security Gifted Education Competition — Individual",
    detailKo: "영남권 예선", detailEn: "Yeongnam Qualifier", resultKo: "2등", resultEn: "2nd", evidence: "provided",
  },
];

export const starterProjects: Project[] = [
  {
    id: "parallax", slug: "parallax-hangul", titleKo: "PARALLAX · 한글 손글씨 인식 실험",
    titleEn: "PARALLAX · Hangul Handwriting Lab", category: "Research", status: "research", year: 2026,
    summaryKo: "같은 한글을 다른 순서로 학습한 두 신경망은 언제부터 다른 답을 낼까요? 36회에 걸친 판정 변화를 3D로 살펴보고, 직접 쓴 글자를 두 모델이 어떻게 읽는지 비교할 수 있습니다.",
    summaryEn: "When do two neural networks start to disagree if they see the same Hangul samples in a different order? Trace their predictions in 3D across 36 epochs, then try your own handwriting.",
    tech: ["JavaScript", "Python", "Neural Networks", "3D"],
    demo: "https://smarttiger2338.github.io/parallax-hangul/",
    repoId: 1506347208, originalDescription: "같은 한글을 다른 순서로 학습한 두 신경망의 판정 기록. 36회차 3D 궤적과 손글씨 인식 비교.",
    href: "https://github.com/Smarttiger2338/parallax-hangul", published: true, sortOrder: 0, accent: "blue",
  },
  {
    id: "akfes-messenger", slug: "akfes-secure-messenger", titleKo: "AKFES Secure Messenger",
    titleEn: "AKFES Secure Messenger", category: "Security", status: "ongoing", year: 2026,
    summaryKo: "메시지와 파일을 기기에서 암호화하고 수신 기기에서 복호화하는 메신저입니다. 서버는 참여 권한을 확인하고, 오프라인이었던 기기가 다시 연결되면 암호문을 전달합니다.",
    summaryEn: "An end-to-end encrypted messenger for messages and files. The server checks conversation membership and delivers encrypted content when an offline device reconnects.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "WebSocket"],
    repoId: 1452613672, originalDescription: "AKFES Secure Messenger의 서버 소스 코드",
    href: "https://github.com/Smarttiger2338/AKFES-Secure-Messenger", published: true, sortOrder: 1, accent: "violet",
  },
  {
    id: "transitguard", slug: "transitguard", titleKo: "TransitGuard · 대중교통 환승 분석",
    titleEn: "TransitGuard · Transfer Analysis", category: "Software", status: "prototype", year: 2026,
    summaryKo: "정류장 사이를 걷는 시간과 다음 차의 도착 시각을 비교해 환승 여유를 계산합니다. 여러 경로의 환승 가능성과 점수를 웹 데모와 Python API에서 비교할 수 있습니다.",
    summaryEn: "Compare walking times with upcoming departures to see how much time each transfer leaves. A web demo and Python API score candidate routes and flag tight or missed connections.",
    tech: ["Python", "FastAPI", "TAGO", "Open Data"],
    repoId: 1341989910,
    href: "https://github.com/Smarttiger2338/transitguard", published: true, sortOrder: 2, accent: "orange",
  },
  {
    id: "akfes-file", slug: "akfes-file-encryption", titleKo: "AKFES · Arduino 파일 암호화 앱",
    titleEn: "AKFES · Arduino File Encryption", category: "Security", status: "prototype", year: 2026,
    summaryKo: "Arduino에 연결한 키패드로 비밀번호를 입력하는 Windows 앱입니다. Electron 앱에서 파일을 선택하면 Flask 서버가 라이선스를 확인하고 파일을 암호화하거나 복호화합니다.",
    summaryEn: "A Windows app with an Arduino keypad for password entry. Select a file in Electron and the Flask server checks the license, then encrypts or decrypts the file.",
    tech: ["Arduino", "Electron", "Flask", "AES-256-GCM"],
    repoId: 1285771967, originalDescription: "Arduino Keypad-Based File Encryption System",
    href: "https://github.com/Smarttiger2338/AKFES-APP", published: true, sortOrder: 3, accent: "lime",
  },
  {
    id: "pulsar", slug: "multi-pulsar-key-generation", titleKo: "다중 펄서 기반 암호 키 생성 연구",
    titleEn: "Multi-pulsar Cryptographic Key Research", category: "Research", status: "research", year: 2026,
    summaryKo: "여러 펄서의 타이밍 잔차를 결합한 난수·키 생성 구조의 가능성과 한계를 분석하는 연구입니다.",
    summaryEn: "Research into the feasibility and limits of combining timing residuals from multiple pulsars for random key material.",
    tech: ["Python", "Signal Processing", "Cryptography", "Statistics"], published: true, sortOrder: 4, accent: "blue",
  },
  {
    id: "image-sim", slug: "digital-image-similarity", titleKo: "디지털 이미지 유사도 판별 연구",
    titleEn: "Digital Image Similarity Study", category: "Forensics", status: "review", year: 2026,
    summaryKo: "재저장·압축·크기 변경 등 이미지 변형이 비AI 유사도 판별 방식에 미치는 영향을 비교하는 탐구 계획입니다.",
    summaryEn: "A planned comparison of how recompression, resizing, and other transformations affect non-AI image similarity methods.",
    tech: ["pHash", "SSIM", "OpenCV", "Digital Forensics"], published: true, sortOrder: 5, accent: "rose",
  },
];

export const labels = {
  ko: { about:"소개", projects:"프로젝트", activities:"활동", timeline:"타임라인", contact:"연락", all:"전체", search:"프로젝트 검색", latest:"최신순", oldest:"오래된순", name:"이름순", status:"상태", category:"분야", noResults:"조건에 맞는 프로젝트가 없습니다.", github:"GitHub 공개 활동", githubFallback:"GitHub 공개 데이터를 불러오지 못했습니다. 프로필에서 직접 확인할 수 있습니다.", open:"프로젝트 열기", public:"공개", review:"검토 필요", ongoing:"진행 중", prototype:"프로토타입", research:"연구", admin:"관리자", skip:"본문으로 건너뛰기" },
  en: { about:"About", projects:"Projects", activities:"Activities", timeline:"Timeline", contact:"Contact", all:"All", search:"Search projects", latest:"Newest", oldest:"Oldest", name:"Name", status:"Status", category:"Field", noResults:"No projects match these filters.", github:"Public GitHub activity", githubFallback:"GitHub public data is temporarily unavailable. Visit the profile directly.", open:"Open project", public:"Public", review:"Needs review", ongoing:"In progress", prototype:"Prototype", research:"Research", admin:"Admin", skip:"Skip to content" },
} as const;

export function filterProjects(items: Project[], query: string, category: string, status: string, sort: string, locale: Locale) {
  const q = query.trim().toLowerCase();
  return items.filter((p) => p.published)
    .filter((p) => category === "all" || p.category === category)
    .filter((p) => status === "all" || p.status === status)
    .filter((p) => !q || [p.slug,p.titleKo,p.titleEn,p.summaryKo,p.summaryEn,p.href,p.repoDescription,p.commit?.title,...p.tech].join(" ").toLowerCase().includes(q))
    .sort((a,b) => {
      if (sort === "name") return (locale === "ko" ? a.titleKo : a.titleEn).localeCompare(locale === "ko" ? b.titleKo : b.titleEn);
      const date = (p: Project) => p.pushedAt ? Date.parse(p.pushedAt) : Date.UTC(p.year, 0, 1);
      const newest = date(b) - date(a) || a.sortOrder - b.sortOrder;
      return sort === "oldest" ? -newest : newest;
    });
}

export function safeExternalUrl(value: string | undefined) {
  if (!value) return undefined;
  try { const u = new URL(value); return u.protocol === "https:" ? u.toString() : undefined; } catch { return undefined; }
}
