import type { Project } from "./portfolio.ts";

const owner = "Smarttiger2338";
const api = "https://api.github.com";
const portfolioId = 1508341518;
// Leave older, unselected work out until the owner pushes to it again.
const start = Date.parse("2026-12-23T08:19:26Z");

type Repo = {
  id: number; name: string; owner: { login: string }; private: boolean; visibility: string;
  fork: boolean; archived: boolean; disabled: boolean; pushed_at: string | null;
  description: string | null; language: string | null; topics: string[]; homepage: string | null;
  size: number; default_branch: string;
};

function homepage(value: string | null) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* Ignore malformed project URLs. */ }
}

export function mergeProjects(curated: Project[], repos: Repo[]): Project[] {
  const manual = curated.filter(p => p.published && !p.repoId);
  const mapped = new Map(curated.filter(p => p.repoId).map(p => [p.repoId, p]));
  const projects = new Map<number, Project>();
  for (const r of repos) {
    const original = mapped.get(r.id);
    if (r.owner?.login?.toLowerCase() !== owner.toLowerCase() ||
        r.visibility !== "public" || r.private !== false || r.fork || r.archived || r.disabled ||
        r.id === portfolioId || !/^[a-z0-9_.-]+$/i.test(r.name) || /^\.{1,2}$/.test(r.name) ||
        r.topics.includes("portfolio-hide") || original?.published === false ||
        !r.pushed_at || !Number.isFinite(Date.parse(r.pushed_at))) continue;
    if (!original && !r.topics.includes("portfolio") &&
        (Date.parse(r.pushed_at) < start || (!r.size && !r.language))) continue;

    const href = `https://github.com/${owner}/${r.name}`;
    const description = r.description?.trim() || "";
    const year = Number(r.pushed_at.slice(0, 4));
    const tech = [...(original?.tech || [])];
    for (const label of [r.language, ...r.topics.filter(t => t !== "portfolio").slice(0, 5)]) {
      if (label && !tech.some(t => t.toLowerCase() === label.toLowerCase())) tech.push(label);
    }
    const base: Project = original || {
      id: `github-${r.id}`, slug: r.name, titleKo: r.name, titleEn: r.name,
      summaryKo: description, summaryEn: description, category: "Software", status: "public",
      published: true, sortOrder: 0, accent: "blue", year, tech,
    };
    projects.set(r.id, {
      ...base, repoId: r.id, href, demo: homepage(r.homepage) || original?.demo,
      tech, year, pushedAt: r.pushed_at, branch: r.default_branch,
      // Keep both translations; show any new repository description alongside them.
      repoDescription: original && description && description !== original.originalDescription
        ? description : undefined,
    });
  }
  return [...projects.values(), ...manual];
}

async function getJSON(path: string, signal: AbortSignal, token?: string) {
  const response = await fetch(api + path, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(10000)]),
    headers: token ? { Authorization: "Bearer " + token } : {},
    credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
  });
  if (!response.ok) throw new Error("GitHub HTTP " + response.status);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Unexpected GitHub response");
  return data;
}

export async function readProjects(curated: Project[], signal: AbortSignal, token?: string) {
  const repos: Repo[] = [];
  for (let page = 1; ; page++) {
    const rows = await getJSON(`/users/${owner}/repos?type=owner&sort=full_name&per_page=100&page=${page}`, signal, token);
    repos.push(...rows);
    if (rows.length < 100) break;
  }
  if (!repos.some(r => r.id === portfolioId)) throw new Error("Incomplete repository list");
  return mergeProjects(curated, repos);
}

// Only request new headlines for changed branches. The public list still works if
// the optional commit endpoint is unavailable or a browser hits its rate limit.
export async function withHeadlines(projects: Project[], previous: Project[], signal: AbortSignal, token?: string) {
  const latest = projects.filter(p => p.repoId).sort((a,b) => Date.parse(b.pushedAt!) - Date.parse(a.pushedAt!));
  const pending = new Set(latest.slice(0, 12));
  return Promise.all(projects.map(async p => {
    if (!pending.has(p)) return p;
    const old = previous.find(item => item.repoId === p.repoId);
    if (old?.commit && old.pushedAt === p.pushedAt && old.branch === p.branch) {
      return { ...p, commit: old.commit };
    }
    try {
      const name = p.href!.split("/").pop();
      const [row] = await getJSON(`/repos/${owner}/${name}/commits?per_page=1`, signal, token);
      const title = row?.commit?.message?.split(/\r?\n/)[0]?.trim();
      if (title && /^[0-9a-f]{40}$/.test(row.sha)) {
        return { ...p, commit: { sha: row.sha, title: title.slice(0, 160) } };
      }
    } catch { /* A missing headline should never hide a repository. */ }
    return p;
  }));
}
