// The AI crawler tracker (ROADMAP.md, "AI crawler access tracker"): what a site's robots.txt says to each AI crawler,
// whether it publishes an llms.txt, and the weekly shares across the tracked sites. No Node APIs, so it can be tested
// on its own; the crawl itself is scripts/ai-crawlers/crawl.mjs.

import { robotsGroups, blocksWholeSite, groupsFor } from './llmsTxt.js';

// The robots.txt tokens tracked, in the order of each row's verdict string. Changing the order or the list changes how
// stored snapshots read, so only append, and keep `crawlers` in every snapshot. Each vendor's own page must be checked
// before a page states what a token is for (the roadmap's rule); `role` is our working label until then.
export const CRAWLERS = [
  { token: 'GPTBot', vendor: 'OpenAI', role: 'training' },
  { token: 'OAI-SearchBot', vendor: 'OpenAI', role: 'search' },
  { token: 'ChatGPT-User', vendor: 'OpenAI', role: 'user' },
  { token: 'ClaudeBot', vendor: 'Anthropic', role: 'training' },
  { token: 'Claude-SearchBot', vendor: 'Anthropic', role: 'search' },
  { token: 'Claude-User', vendor: 'Anthropic', role: 'user' },
  { token: 'anthropic-ai', vendor: 'Anthropic', role: 'legacy' },
  { token: 'Claude-Web', vendor: 'Anthropic', role: 'legacy' },
  { token: 'Google-Extended', vendor: 'Google', role: 'training' },
  { token: 'Applebot-Extended', vendor: 'Apple', role: 'training' },
  { token: 'PerplexityBot', vendor: 'Perplexity', role: 'search' },
  { token: 'Perplexity-User', vendor: 'Perplexity', role: 'user' },
  { token: 'Meta-ExternalAgent', vendor: 'Meta', role: 'training' },
  { token: 'CCBot', vendor: 'Common Crawl', role: 'training' },
  { token: 'Bytespider', vendor: 'ByteDance', role: 'training' },
  { token: 'Amazonbot', vendor: 'Amazon', role: 'training' },
];

// One letter per crawler:
//   B  a group naming it shuts out the whole site
//   P  a group naming it disallows some paths only
//   A  a group names it and disallows nothing
//   W  not named, and the "*" group shuts out the whole site (aimed at every crawler, not at AI)
//   D  not named; whatever "*" says applies
//   N  the site has no robots.txt (a 4xx, or a page of HTML in its place), so nothing is disallowed
export const VERDICT = { blocked: 'B', partial: 'P', allowed: 'A', wildcard: 'W', default: 'D', none: 'N' };

export function crawlerVerdicts(robotsText, crawlers = CRAWLERS) {
  const groups = robotsGroups(robotsText);
  return crawlers
    .map(({ token }) => {
      const own = groups.filter((g) => g.agents.includes(token.toLowerCase()));
      if (own.length) {
        if (own.some((g) => blocksWholeSite(g.rules))) return VERDICT.blocked;
        if (own.some((g) => g.rules.some((r) => !r.allow && r.path))) return VERDICT.partial;
        return VERDICT.allowed;
      }
      const star = groups.filter((g) => g.agents.includes('*'));
      return star.some((g) => blocksWholeSite(g.rules)) ? VERDICT.wildcard : VERDICT.default;
    })
    .join('');
}

// RFC 9309 path matching: "*" is any run of characters, a final "$" anchors the end.
function ruleMatches(rulePath, path) {
  const anchored = rulePath.endsWith('$');
  const body = (anchored ? rulePath.slice(0, -1) : rulePath).replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
  return new RegExp(`^${body}${anchored ? '$' : ''}`).test(path);
}

// Whether robots.txt lets `token` fetch `path`: the longest matching rule wins, Allow on a tie, allowed when none match.
export function pathAllowed(robotsText, token, path) {
  const rules = groupsFor(robotsGroups(robotsText), token)
    .flatMap((g) => g.rules)
    .filter((r) => r.path && ruleMatches(r.path, path));
  if (!rules.length) return true;
  const longest = Math.max(...rules.map((r) => r.path.length));
  return rules.some((r) => r.path.length === longest && r.allow);
}

// What a fetch of robots.txt tells us: 'ok' (rules to read), 'none' (no file: a 4xx, per RFC 9309, or HTML served in
// its place) or 'error' (no answer, or a 5xx: the site's rules are unknown that week).
export function robotsOutcome(res) {
  if (!res) return 'error';
  if (res.status >= 500) return 'error';
  if (res.status >= 400) return 'none';
  if (res.status !== 200) return 'error';
  return looksLikeHtml(res) ? 'none' : 'ok';
}

const looksLikeHtml = (res) => /text\/html/i.test(res.headers?.['content-type'] || '') || /^\s*<(!doctype|html|head|body)/i.test(res.body || '');

// One letter for llms.txt:
//   Y  served as text, starting with an H1 (the format's only required part)
//   T  served as text without the H1
//   N  not there (a 4xx, or a page of HTML: many sites answer every address with their app)
//   E  no answer or a 5xx
//   S  skipped: robots.txt asks crawlers like ours to stay off /llms.txt
export const LLMS = { yes: 'Y', text: 'T', no: 'N', error: 'E', skipped: 'S' };

export function llmsVerdict(res) {
  if (!res || res.status >= 500) return LLMS.error;
  if (res.status !== 200 || looksLikeHtml(res)) return res.status >= 300 && res.status < 400 ? LLMS.error : LLMS.no;
  const first = String(res.body || '').replace(/^﻿/, '').split(/\r?\n/).find((l) => l.trim() !== '') || '';
  return /^#\s+\S/.test(first) ? LLMS.yes : LLMS.text;
}

const share = (n, of) => (of ? Math.round((n / of) * 1000) / 10 : null);

// A snapshot's numbers: rows are [domain, robots outcome, verdict string, llms letter]. Shares are of the sites whose
// robots.txt (or llms.txt) answered that week, never of all tracked sites, so a site that was down counts nowhere.
export function summarize({ crawlers, rows }) {
  const answered = rows.filter((r) => r[1] !== 'error');
  const withFile = answered.filter((r) => r[1] === 'ok');
  const perCrawler = crawlers.map((token, i) => {
    const letters = answered.map((r) => r[2][i]);
    const count = (letter) => letters.filter((l) => l === letter).length;
    const blocked = count(VERDICT.blocked);
    return {
      token,
      blocked,
      partial: count(VERDICT.partial),
      named: blocked + count(VERDICT.partial) + count(VERDICT.allowed),
      wildcard: count(VERDICT.wildcard),
      blockedShare: share(blocked, answered.length),
    };
  });
  const anyBlocked = answered.filter((r) => r[2].includes(VERDICT.blocked)).length;
  const llmsAnswered = rows.filter((r) => r[3] !== LLMS.error && r[3] !== LLMS.skipped);
  const llmsYes = llmsAnswered.filter((r) => r[3] === LLMS.yes).length;
  return {
    sites: rows.length,
    answered: answered.length,
    withRobots: withFile.length,
    anyAiBlocked: anyBlocked,
    anyAiBlockedShare: share(anyBlocked, answered.length),
    crawlers: perCrawler,
    llms: {
      answered: llmsAnswered.length,
      yes: llmsYes,
      textOnly: llmsAnswered.filter((r) => r[3] === LLMS.text).length,
      yesShare: share(llmsYes, llmsAnswered.length),
    },
  };
}
