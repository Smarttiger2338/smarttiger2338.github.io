"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useMemo, useState } from "react";
import { Code2, Languages, Menu, Moon, Search, Sun, X } from "lucide-react";
import { readProjects, withHeadlines } from "../lib/github";
import { starterProjects, achievements, filterProjects, labels, type Locale, type Project } from "../lib/portfolio";

const sections = ["about", "projects", "activities", "timeline", "contact"] as const;

export function Portfolio({ initialProjects }: { initialProjects: Project[] }) {
  const [locale, setLocale] = useState<Locale>("ko");
  const [theme, setTheme] = useState<"light"|"dark">("dark");
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("latest");
  const [activity, setActivity] = useState<number[] | null>(null);
  const t = labels[locale];
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);

  useEffect(() => {
    const saved = localStorage.getItem("chiwon-theme");
    const next = saved === "light" || saved === "dark" ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(next); document.documentElement.dataset.theme = next;
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://github-contributions-api.jogruber.de/v4/Smarttiger2338?y=last", { signal: controller.signal, referrerPolicy: "no-referrer" })
      .then((r) => r.ok ? r.json() as Promise<{contributions:{level:number}[]}> : Promise.reject())
      .then((d) => setActivity(d.contributions.slice(-371).map(day => Math.max(0, Math.min(4, Number(day.level) || 0)))))
      .catch(() => setActivity(null));
    return () => controller.abort();
  }, []);
  const [catalog, setCatalog] = useState(initialProjects);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let previous = initialProjects;
    let running = false;
    let checked = 0;
    async function sync() {
      if (document.hidden || running || Date.now() - checked < 60000) return;
      checked = Date.now();
      running = true;
      try {
        const items = await readProjects(starterProjects, signal);
        const next = await withHeadlines(items, previous, signal);
        if (signal.aborted) return;
        previous = next;
        setCatalog(next);
        setCategory(c => next.some(p => p.category === c) ? c : "all");
      } catch {
        // Keep the last complete list on timeouts, offline visits and API limits.
      } finally {
        running = false;
      }
    }
    sync();
    const timer = setInterval(sync, 300000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      controller.abort();
    };
  }, [initialProjects]);

  const toggleTheme = () => { const next = theme === "dark" ? "light" : "dark"; setTheme(next); localStorage.setItem("chiwon-theme", next); document.documentElement.dataset.theme = next; };
  const projects = useMemo(() => filterProjects(catalog, query, category, status, sort, locale), [catalog, query, category, status, sort, locale]);
  const categories = ["all", ...new Set(catalog.map((p) => p.category))];

  return <div className="site-shell">
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="CHIWON home"><span>C</span>HIWON</a>
      <nav className={menu ? "nav open" : "nav"} aria-label="Primary">{sections.map((s) => <a key={s} href={`#${s}`} onClick={() => setMenu(false)}>{t[s]}</a>)}</nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setLocale(locale === "ko" ? "en" : "ko")} aria-label="Switch language"><Languages size={18}/><span>{locale.toUpperCase()}</span></button>
        <button className="icon-button compact" onClick={toggleTheme} aria-label={`Use ${theme === "dark" ? "light" : "dark"} theme`}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <button className="icon-button compact menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-kicker">CHIWON · Curiosity into Creation.</div>
        <div className="hero-copy">
          <p className="hero-name">김도현 <span>/ DoHyun Kim</span></p>
          <h1 id="hero-title">{locale === "ko" ? <>보안과 소프트웨어를 탐구하고,<br/>작동하는 결과물로 만듭니다.</> : <>Exploring security and software,<br/>then making ideas work.</>}</h1>
          <p className="hero-description">{locale === "ko" ? "보안 메신저를 만들고, 한글 손글씨를 읽는 두 신경망의 판단이 어떻게 달라지는지 연구합니다." : "I build secure messaging software and study how two neural networks learn to read handwritten Hangul."}</p>
          <div className="hero-links"><a href="#projects">{locale === "ko" ? "프로젝트 보기" : "Selected work"}</a><a href="https://github.com/Smarttiger2338" target="_blank" rel="noreferrer">GitHub</a><a href="https://dreamhack.io/users/78335" target="_blank" rel="noreferrer">Dreamhack</a></div>
        </div>
      </section>

      <section className="section about-grid" id="about">
        <div><span className="section-index">01</span><h2>{t.about}</h2></div>
        <div className="manifesto"><p className="lead">{locale === "ko" ? "기술을 사용하는 데서 멈추지 않고, 왜 작동하며 어디에서 실패하는지 직접 확인합니다." : "I go beyond using technology to examine why it works, where it fails, and how it can improve."}</p><p>{locale === "ko" ? "CHIWON은 개발 결과뿐 아니라 질문, 실험, 실패와 개선 과정을 함께 남기는 개인 작업 기록입니다." : "CHIWON documents not only outcomes, but also the questions, experiments, failures, and iterations behind them."}</p><div className="principles"><span>Evidence first</span><span>Build to learn</span><span>Security by design</span></div></div>
      </section>

      <section className="section" id="projects">
        <div className="section-heading"><div><span className="section-index">02</span><h2>{t.projects}</h2></div><p>{locale === "ko" ? `프로젝트 ${projects.length}개` : `${projects.length} ${projects.length === 1 ? "project" : "projects"}`}</p></div>
        <div className="project-tools">
          <label className="search"><Search size={18}/><span className="sr-only">{t.search}</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder={t.search}/></label>
          <label><span className="sr-only">{t.category}</span><select value={category} onChange={(e)=>setCategory(e.target.value)}>{categories.map((x)=><option value={x} key={x}>{x === "all" ? `${t.category} · ${t.all}` : x}</option>)}</select></label>
          <label><span className="sr-only">{t.status}</span><select value={status} onChange={(e)=>setStatus(e.target.value)}><option value="all">{t.status} · {t.all}</option>{["ongoing","research","prototype","review","public"].map((x)=><option value={x} key={x}>{t[x as keyof typeof t]}</option>)}</select></label>
          <label><span className="sr-only">Sort</span><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="latest">{t.latest}</option><option value="oldest">{t.oldest}</option><option value="name">{t.name}</option></select></label>
        </div>
        <div className="project-grid" aria-live="polite">{projects.map((p, i) => <article className={`project-card card-${i % 3}`} key={p.id}>
          <span className="project-number">{String(i + 1).padStart(2,"0")}</span>
          <div className="project-main">
            <div className="card-meta"><span>{p.category}</span><span>{p.pushedAt ?
              <time dateTime={p.pushedAt}>{locale === "ko" ? "업데이트" : "Updated"} {new Date(Date.parse(p.pushedAt) + 9*3600000).toISOString().slice(0,16).replace("T", " ")} KST</time>
              : p.year}</span></div>
            <h3>{locale === "ko" ? p.titleKo : p.titleEn}</h3>
            {(p.summaryKo || p.summaryEn) && <p>{locale === "ko" ? p.summaryKo : p.summaryEn}</p>}
            {p.repoDescription && <p className="repo-description">{p.repoDescription}</p>}
            {p.tech.length > 0 && <div className="tags">{p.tech.map((x)=><span key={x}>{x}</span>)}</div>}
            {p.commit && <a className="commit-link" href={`${p.href}/commit/${p.commit.sha}`} target="_blank" rel="noreferrer">
              <span>{locale === "ko" ? "최근 커밋" : "Latest commit"}</span>{p.commit.title}
            </a>}
          </div>
          <div className="card-footer"><span className={`status ${p.status}`}>{t[p.status]}</span>
            {p.demo && <a className="demo-link" href={p.demo} target="_blank" rel="noreferrer">{locale === "ko" ? "직접 체험" : "Live demo"}</a>}
            {p.href && <a href={p.href} target="_blank" rel="noreferrer" aria-label={`${p.titleEn} GitHub`}>GitHub</a>}
          </div>
        </article>)}{!projects.length && <p className="empty">{t.noResults}</p>}</div>
      </section>

      <section className="section activity-section" id="activities"><div><span className="section-index">03</span><h2>{t.activities}</h2></div><div className="activity-stack">
        <article className="achievement-archive" aria-labelledby="achievement-title">
          <div className="archive-grid" aria-hidden="true"/>
          <header><div><span className="archive-kicker">Competition & Awards</span><h3 id="achievement-title">{locale === "ko" ? "수상 및 대회 기록" : "Competition record"}</h3><p>{locale === "ko" ? "최근 기록을 먼저 보여주고, 이전 기록은 필요할 때 펼쳐볼 수 있습니다." : "Recent entries first, with the rest available on demand."}</p></div><a href="https://dreamhack.io/users/78335" target="_blank" rel="noreferrer">Dreamhack</a></header>
          <ol className="achievement-list">
            {achievements.slice(0,3).map((award, index) => <li className={award.kind} key={award.id}>
              <span className="record-index" aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>
              <time dateTime={award.date ?? String(award.year)}><b>{award.year}</b><span>{award.date ? locale === "ko" ? award.dateKo : award.dateEn : locale === "ko" ? "날짜 미기록" : "—"}</span></time>
              <div className="record-copy"><span className="record-kind">{locale === "ko" ? award.kindKo : award.kindEn}</span><h4>{award.href ? <a href={award.href} target="_blank" rel="noreferrer">{locale === "ko" ? award.titleKo : award.titleEn}</a> : locale === "ko" ? award.titleKo : award.titleEn}</h4><p>{locale === "ko" ? award.detailKo : award.detailEn}</p></div>
              <strong>{locale === "ko" ? award.resultKo : award.resultEn}</strong>
            </li>)}
          </ol>
          {achievements.length > 3 && <details className="award-more"><summary>{locale === "ko" ? `이전 기록 ${achievements.length - 3}개 보기` : `View ${achievements.length - 3} earlier entries`}</summary><ol className="achievement-list">{achievements.slice(3).map((award, index) => <li className={award.kind} key={award.id}><span className="record-index" aria-hidden="true">{String(index + 4).padStart(2,"0")}</span><time dateTime={award.date ?? String(award.year)}><b>{award.year}</b><span>{award.date ? locale === "ko" ? award.dateKo : award.dateEn : locale === "ko" ? "날짜 미기록" : "—"}</span></time><div className="record-copy"><span className="record-kind">{locale === "ko" ? award.kindKo : award.kindEn}</span><h4>{award.href ? <a href={award.href} target="_blank" rel="noreferrer">{locale === "ko" ? award.titleKo : award.titleEn}</a> : locale === "ko" ? award.titleKo : award.titleEn}</h4><p>{locale === "ko" ? award.detailKo : award.detailEn}</p></div><strong>{locale === "ko" ? award.resultKo : award.resultEn}</strong></li>)}</ol></details>}
        </article>
        <article className="wide-card"><span>Focus / 2026</span><h3>{locale === "ko" ? "관찰하고, 검증하고, 기록합니다." : "Observe. Verify. Document."}</h3><p>{locale === "ko" ? "프로젝트 결과뿐 아니라 가설, 실험, 실패 원인과 개선 과정을 함께 남깁니다." : "Projects document not only outcomes, but hypotheses, experiments, failure modes, and iteration."}</p></article>
        <article className="github-card"><div className="github-title"><div><Code2/><h3>{t.github}</h3></div><a href="https://github.com/Smarttiger2338" target="_blank" rel="noreferrer">@Smarttiger2338</a></div>{activity ? <div className="contribution-grid" aria-label="Recent public GitHub contribution levels">{activity.map((v,i)=><i key={i} data-level={v}/>)}</div> : <p className="github-fallback">{t.githubFallback}</p>}</article>
      </div></section>

      <section className="section timeline-section" id="timeline"><div><span className="section-index">04</span><h2>{t.timeline}</h2></div><ol className="timeline">
        <li><time dateTime="2026-12">2026.12</time><div><h3>{locale === "ko" ? "한글 손글씨 인식 실험 공개" : "Published a Hangul handwriting experiment"}</h3><p>PARALLAX</p></div></li>
        <li><time>2026 — NOW</time><div><h3>{locale === "ko" ? "보안 메신저 설계와 검증" : "Secure messenger design & verification"}</h3><p>AKFES Secure Messenger</p></div></li><li><time dateTime="2026-08">2026.08</time><div><h3>{locale === "ko" ? "대중교통 환승 분석 도구와 파일 암호화 앱" : "Transit transfer analysis and file encryption tools"}</h3><p>TransitGuard · AKFES</p></div></li>
        <li><time>2026</time><div><h3>{locale === "ko" ? "펄서 타이밍 기반 키 생성 연구" : "Pulsar timing key-generation research"}</h3><p>Research / Cryptography</p></div></li><li><time>NEXT</time><div><h3>{locale === "ko" ? "디지털 포렌식 역량 확장" : "Building digital-forensics capability"}</h3><p>Learning in public</p></div></li>
      </ol></section>

      <section className="contact section" id="contact"><span className="section-index">05</span><p>{locale === "ko" ? "흥미로운 문제와 협업 제안을 기다립니다." : "Open to interesting problems and thoughtful collaborations."}</p><h2>{locale === "ko" ? "함께 이야기해요." : "Let’s talk."}</h2><div className="contact-links"><a href="https://github.com/Smarttiger2338" target="_blank" rel="noreferrer">GitHub</a><a href="https://dreamhack.io/users/78335" target="_blank" rel="noreferrer">Dreamhack</a></div></section>
    </main>
    <footer><span>© 2026 CHIWON</span><span>김도현 / DoHyun Kim</span><a href="#top">{locale === "ko" ? "맨 위로" : "Back to top"}</a></footer>
  </div>;
}
