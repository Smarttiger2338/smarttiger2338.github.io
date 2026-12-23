import test from "node:test";
import assert from "node:assert/strict";
import { achievements, filterProjects, safeExternalUrl, starterProjects } from "../lib/portfolio.ts";
test("search matches Korean and technology keywords",()=>{assert.equal(filterProjects(starterProjects,"암호","all","all","latest","ko").length>=2,true);assert.equal(filterProjects(starterProjects,"OpenCV","all","all","latest","ko")[0].id,"image-sim")});
test("filters status and category",()=>{assert.ok(filterProjects(starterProjects,"","Security","ongoing","latest","en").every((p)=>p.category==="Security"&&p.status==="ongoing"))});
test("sorts by localized title",()=>{const result=filterProjects(starterProjects,"","all","all","name","en");const names=result.map((p)=>p.titleEn);assert.deepEqual(names,[...names].sort((a,b)=>a.localeCompare(b)))});
test("only allows https external links",()=>{assert.equal(safeExternalUrl("javascript:alert(1)"),undefined);assert.equal(safeExternalUrl("http://example.com"),undefined);assert.equal(safeExternalUrl("https://github.com/Smarttiger2338"),"https://github.com/Smarttiger2338")});
test("achievement timeline keeps the requested results and concise context",()=>{assert.equal(achievements.length,6);assert.deepEqual(achievements.map((item)=>item.resultKo),["25위","4위","6위","우수상","4등","2등"]);assert.equal(achievements.find((item)=>item.id==="whitehat-2026-qualifier")?.kindKo,"청소년부 예선 · 1인 팀");assert.equal(achievements.find((item)=>item.id==="whitehat-2026-qualifier")?.detailKo,"청소년부 · 1인 팀 참가 · 온라인");assert.equal(achievements.find((item)=>item.id==="gifted-security-2026-team")?.titleKo,"[KERIS] 제12회 AI 정보보호 영재교육원 정보보안 경진대회 단체전");assert.deepEqual(achievements.filter((item)=>item.date).map((item)=>item.date),["2026-11-07","2026-10-31","2026-10-24","2025-11","2025-10"])});
test("show the latest public work and link to the matching repositories", () => {
  const items = filterProjects(starterProjects, "", "all", "all", "latest", "ko");
  assert.equal(items[0].demo, "https://smarttiger2338.github.io/parallax-hangul/");
  assert.deepEqual(items.filter(p => p.href).map(p => new URL(p.href).pathname), [
    "/Smarttiger2338/parallax-hangul", "/Smarttiger2338/AKFES-Secure-Messenger",
    "/Smarttiger2338/transitguard", "/Smarttiger2338/AKFES-APP"
  ]);
  assert.deepEqual(filterProjects(items, "", "all", "all", "oldest", "en"), items.toReversed());
  assert.equal(filterProjects(items, "손글씨", "Research", "research", "latest", "ko")[0].id, "parallax");
});
