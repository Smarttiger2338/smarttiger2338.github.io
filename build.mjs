import { build } from "esbuild";
import { cp, writeFile, unlink } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { starterProjects } from "./lib/portfolio.ts";

import { readProjects, withHeadlines } from "./lib/github.ts";

const signal = AbortSignal.timeout(45000);
const token = process.env.GITHUB_TOKEN;
const projects = await withHeadlines(await readProjects(starterProjects, signal, token), [], signal, token);
console.log("Public portfolio projects:", projects.length);
const snapshot = JSON.stringify(projects).replaceAll("<", "\\u003c");

const common = {
  bundle: true, jsx: "automatic", format: "esm",
  define: { "process.env.NODE_ENV": '"production"' }
};
// Render the same project list into HTML so it is available before JavaScript loads.
await build({
  ...common, entryPoints: ["app/portfolio.tsx"], platform: "node",
  packages: "external", outfile: ".ssr.mjs"
});
const { Portfolio } = await import("./.ssr.mjs");
await unlink(".ssr.mjs");
const html = renderToString(createElement(Portfolio, { initialProjects: projects }));
const { metafile } = await build({
  ...common, entryPoints: ["app/main.tsx"], outdir: "dist", entryNames: "[name]-[hash]",
  minify: true, metafile: true, target: "es2022"
});
const script = Object.keys(metafile.outputs).find(path => path.endsWith(".js"));
const css = metafile.outputs[script].cssBundle;
await cp("public", "dist", { recursive: true });
await writeFile("dist/index.html", `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CHIWON · 김도현 | DoHyun Kim</title>
  <meta name="description" content="김도현의 보안·소프트웨어·연구 포트폴리오. 한글 손글씨 인식 실험 PARALLAX, AKFES, TransitGuard와 정보보안 대회 기록을 소개합니다.">
  <link rel="canonical" href="https://smarttiger2338.github.io/">
  <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  <meta property="og:title" content="CHIWON · 김도현 | DoHyun Kim">
  <meta property="og:description" content="한글 손글씨 인식 실험, 보안 메신저, 대중교통 환승 분석 프로젝트와 연구 기록">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://smarttiger2338.github.io/">
  <link rel="stylesheet" href="./${css.slice(5)}">
  <script>try{document.documentElement.dataset.theme=localStorage.getItem("chiwon-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}catch{}</script>
</head>
<body><div id="root">${html}</div><script type="application/json" id="projects-data">${snapshot}</script><script type="module" src="./${script.slice(5)}"></script></body>
</html>`);
