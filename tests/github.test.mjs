import test from "node:test";
import assert from "node:assert/strict";
import { mergeProjects, readProjects } from "../lib/github.ts";
import { starterProjects, filterProjects } from "../lib/portfolio.ts";

const repo = {
  id: 123, name: "example", owner: { login: "Smarttiger2338" },
  visibility: "public", private: false, fork: false, archived: false, disabled: false,
  size: 5, topics: ["cli"], language: "Go", homepage: "https://example.com",
  default_branch: "main", description: "새 도구", pushed_at: "2026-12-24T00:01:00Z"
};
const parallax = { ...repo, id: 1506347208, name: "renamed", homepage: null };
const portfolio = { ...repo, id: 1508341518, name: "smarttiger2338.github.io" };
const signal = new AbortController().signal;

test("new projects, metadata edits and push order appear without editing the catalog", () => {
  const projects = mergeProjects(starterProjects, [parallax, repo, { ...repo, description: "새 설명", pushed_at: "2026-12-25T10:01:00Z" }]);
  const latest = filterProjects(projects, "", "all", "all", "latest", "ko");
  assert.equal(latest.length, 4);
  assert.equal(latest[0].summaryKo, "새 설명");
  assert.equal(latest[0].demo, "https://example.com/");
  assert.deepEqual(latest[0].tech, ["Go", "cli"]);
  assert.equal(latest[1].href, "https://github.com/Smarttiger2338/renamed");
  assert.equal(latest[1].summaryEn, starterProjects[0].summaryEn);
  assert.equal(latest[1].repoDescription, "새 도구");
  assert.equal(latest[1].demo, starterProjects[0].demo);
  assert.deepEqual(latest.slice(2).map(p => p.id), ["pulsar", "image-sim"]);
});

test("hidden, removed, private, forked and archived repositories stay off the page", () => {
  for (const change of [{private:true}, {visibility:"private"}, {archived:true}, {disabled:true}, {fork:true}, {topics:["portfolio-hide"]}, {owner:{login:"other"}}]) {
    assert.deepEqual(mergeProjects(starterProjects,[portfolio,{...parallax,...change}]).map(p=>p.id),["pulsar","image-sim"]);
  }
  assert.equal(mergeProjects([], [{...repo, homepage:"javascript:alert(1)"}])[0].demo, undefined);
});

test("older unselected projects can opt in or return on a new push", () => {
  const old = { ...repo, pushed_at: "2020-01-01T00:00:00Z" };
  assert.equal(mergeProjects([], [old]).length, 0);
  assert.equal(mergeProjects([], [{ ...old, topics:["portfolio"] }]).length, 1);
  assert.equal(mergeProjects([], [repo]).length, 1);
});

test("read every page and reject an incomplete refresh", async t => {
  const fetch = t.mock.method(globalThis, "fetch", async url => Response.json(
    url.endsWith("page=1") ? Array(100).fill(portfolio) : [repo]
  ));
  assert.equal((await readProjects([], signal))[0].id, "github-123");
  assert.equal(fetch.mock.callCount(), 2);
  fetch.mock.mockImplementation(async () => Response.json([]));
  await assert.rejects(readProjects([], signal), /Incomplete/);
  fetch.mock.mockImplementation(async () => new Response("", { status: 403 }));
  await assert.rejects(readProjects([], signal), /403/);
});

test("a new push changes the order without exposing technical activity", () => {
  const update = { ...parallax, pushed_at: "2026-12-24T05:00:00Z" };
  const items = mergeProjects(starterProjects, [repo, update]);
  const latest = filterProjects(items, "", "all", "all", "latest", "ko");
  assert.equal(latest[0].id, "parallax");
  assert.equal(latest[1].id, "github-123");
  assert.equal(latest[0].summaryKo, starterProjects[0].summaryKo);
  assert.ok(!("commit" in latest[0]));
});
