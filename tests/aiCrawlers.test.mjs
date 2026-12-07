// node --test tests/aiCrawlers.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crawlerVerdicts, pathAllowed, robotsOutcome, llmsVerdict, summarize } from '../src/lib/aiCrawlers.js';

const two = [{ token: 'GPTBot' }, { token: 'ClaudeBot' }];

test('a group naming a crawler decides for it; others fall to "*"', () => {
  const robots = 'User-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nDisallow: /admin';
  assert.equal(crawlerVerdicts(robots, two), 'BD');
});

test('several User-agent lines share one group, case ignored', () => {
  const robots = 'User-agent: gptbot\nUser-agent: CLAUDEBOT\nDisallow: /';
  assert.equal(crawlerVerdicts(robots, two), 'BB');
});

test('partial, allowed and wildcard verdicts', () => {
  assert.equal(crawlerVerdicts('User-agent: GPTBot\nDisallow: /private\n\nUser-agent: ClaudeBot\nAllow: /', two), 'PA');
  assert.equal(crawlerVerdicts('User-agent: GPTBot\nDisallow:', two).at(0), 'A', 'an empty Disallow allows everything');
  assert.equal(crawlerVerdicts('User-agent: *\nDisallow: /', two), 'WW');
  assert.equal(crawlerVerdicts('User-agent: GPTBot\nDisallow: /\nAllow: /', two).at(0), 'P', 'Allow: / beside Disallow: / is not a whole-site block');
});

test('comments are ignored', () => {
  assert.equal(crawlerVerdicts('User-agent: GPTBot # OpenAI\nDisallow: / # all of it', two), 'BD');
});

test('path matching: longest rule wins, Allow on a tie, wildcards and $', () => {
  const robots = 'User-agent: *\nDisallow: /\nAllow: /llms.txt';
  assert.equal(pathAllowed(robots, 'CasaDevBot', '/llms.txt'), true);
  assert.equal(pathAllowed('User-agent: *\nDisallow: /*.txt$', 'CasaDevBot', '/llms.txt'), false);
  assert.equal(pathAllowed('User-agent: *\nDisallow: /llms', 'CasaDevBot', '/llms.txt'), false);
  assert.equal(pathAllowed('User-agent: *\nDisallow: /admin', 'CasaDevBot', '/llms.txt'), true);
  assert.equal(pathAllowed('', 'CasaDevBot', '/llms.txt'), true);
});

test('robots.txt outcomes: 4xx and HTML mean no file, 5xx and silence mean unknown', () => {
  assert.equal(robotsOutcome({ status: 200, headers: { 'content-type': 'text/plain' }, body: 'User-agent: *' }), 'ok');
  assert.equal(robotsOutcome({ status: 404, headers: {}, body: '' }), 'none');
  assert.equal(robotsOutcome({ status: 200, headers: { 'content-type': 'text/html' }, body: '<!doctype html>' }), 'none');
  assert.equal(robotsOutcome({ status: 503, headers: {}, body: '' }), 'error');
  assert.equal(robotsOutcome(null), 'error');
});

test('llms.txt: an H1 counts, HTML in its place does not', () => {
  const text = (body) => ({ status: 200, headers: { 'content-type': 'text/plain' }, body });
  assert.equal(llmsVerdict(text('﻿\n# Example\n> A site')), 'Y');
  assert.equal(llmsVerdict(text('Example site\n- [a](https://x)')), 'T');
  assert.equal(llmsVerdict({ status: 200, headers: { 'content-type': 'text/html' }, body: '<html>' }), 'N');
  assert.equal(llmsVerdict({ status: 200, headers: {}, body: '<!DOCTYPE html><html>' }), 'N');
  assert.equal(llmsVerdict({ status: 404, headers: {}, body: '' }), 'N');
  assert.equal(llmsVerdict({ status: 500, headers: {}, body: '' }), 'E');
  assert.equal(llmsVerdict(null), 'E');
});

test('summary shares count only the sites that answered', () => {
  const s = summarize({
    crawlers: ['GPTBot', 'ClaudeBot'],
    rows: [
      ['a.com', 'ok', 'BD', 'Y'],
      ['b.com', 'ok', 'PA', 'N'],
      ['c.com', 'none', 'NN', 'N'],
      ['d.com', 'error', '', 'E'],
      ['e.com', 'ok', 'WW', 'S'],
    ],
  });
  assert.equal(s.sites, 5);
  assert.equal(s.answered, 4);
  assert.equal(s.anyAiBlocked, 1);
  assert.equal(s.anyAiBlockedShare, 25);
  assert.deepEqual(s.crawlers[0], { token: 'GPTBot', blocked: 1, partial: 1, named: 2, wildcard: 1, blockedShare: 25 });
  assert.equal(s.crawlers[1].named, 1);
  assert.equal(s.llms.answered, 3);
  assert.equal(s.llms.yes, 1);
  assert.equal(s.llms.yesShare, 33.3);
});
