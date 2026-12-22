#!/usr/bin/env node
// 옛 상호·중개사무소 표기 재유입 차단. 중개사무소는 2026-12-21 폐업, 사업자(589-24-01721)는 유지·상호 애드컨센트.
// 사용: node scripts/check-company-name.mjs [--selftest]   (위반 있으면 exit 1)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BANNED = [/더블유\s*부동산/, /W\s*부동산/, /28237-2023-00086/, /공인중개사\s*사무소/];
const EXT = /\.(tsx?|jsx?|mjs|html|css|json|txt|md|svg|webmanifest|xml)$|_redirects$/;
const TARGETS = ['src', 'public', 'index.html', 'README.md'];

export function findHits(text) {
  return text.split('\n').flatMap((line, i) => BANNED.filter((re) => re.test(line)).map((re) => `${i + 1}행 ${re.source}`));
}
function walk(p) {
  if (!fs.existsSync(p)) return [];
  if (fs.statSync(p).isFile()) return EXT.test(p) ? [p] : [];
  return fs.readdirSync(p).flatMap((n) => walk(path.join(p, n)));
}

if (process.argv.includes('--selftest')) {
  const ok = findHits('더블유부동산공인중개사사무소 | 대표').length === 2
    && findHits('등록번호 28237-2023-00086').length === 1
    && findHits('애드컨센트 | 대표 이광철 | 사업자등록번호 589-24-01721 | 통신판매업 제2025-인천부평-0992호').length === 0;
  console.log(`[company-name] selftest ${ok ? 'PASS' : 'FAIL'}`);
  process.exit(ok ? 0 : 1);
}
const files = TARGETS.flatMap((t) => walk(path.join(ROOT, t)));
const bad = files.flatMap((f) => findHits(fs.readFileSync(f, 'utf8')).map((h) => `${path.relative(ROOT, f)}:${h}`));
if (!files.length) { console.error('[company-name] 검사 대상 0파일 — FAIL'); process.exit(1); }
if (bad.length) { bad.forEach((b) => console.error('✘', b)); process.exit(1); }
console.log(`✓ [company-name] 옛 상호·중개사무소 표기 0건 (검사 ${files.length}파일)`);
