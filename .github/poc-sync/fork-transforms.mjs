// Inlines reusable content from n8n's library space (absent from the PoC org) and points cross-space links
// to the PoC spaces. node fork-transforms.mjs <upstreamDir> <forkDir> [--check] <paths...>
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SPACES = {
    CxSeOtVxqqhfxMSac0AV: 'F723O5csUOHtKMrXjQzT',
    rPN1zU5jaYNvwH7RzxqA: 'BZpIXw3wFsNVcsJHaGPW',
    jm0ZYRpZIPWge2ZSiDYO: 'CVqOCDXNeshWSm0VR543',
    BKcbOzIWja8NfqKDcqHc: 'O1TZROfuy5oML7hdsuTl',
    r7wKI4I1BgdBCuq5Cvcx: 'kEx4S6twxP979lboYaa8',
    hhM8Cox90Piiv0u0EgHM: 'OsW2cybJYwwsKda8DlK8',
    wMJrGrimpx3PxCJpUswm: 'nd4xCXTdU07PkJJRhaDG',
    '6OmLnmci5kZDzdkzKREn': 'MtULFJy2jwinjt5V0GTy',
    ukPPOMQ6NId4gpAIkPXa: 'V7NOibyUfmMLK3v1khVr',
    WcrJOYW6B9JlV5aiivMA: 'LdZn7IaCPDncajtWKh1P',
};
const INCLUDE = /\{%\s*include\s+"https:\/\/app\.gitbook\.com\/s\/GixZThfitWP21x2gQFpD\/~\/reusable\/([A-Za-z0-9]{20})\/"\s*%\}/g;

const [upstreamDir, forkDir, ...rest] = process.argv.slice(2);
const check = rest.includes('--check');
const paths = rest.filter((arg) => arg !== '--check');

const index = new Map(
    [...readFileSync(join(upstreamDir, 'REUSABLE_CONTENT_INDEX.md'), 'utf8').matchAll(/^\| `([A-Za-z0-9]{20})` \| ([^|]+?) \|/gm)].map((m) => [m[1], m[2].trim()])
);
const includeFiles = new Map();
const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) walk(path);
        else if (entry.name.endsWith('.md')) includeFiles.set(entry.name.slice(0, -3), path);
    }
};
walk(join(upstreamDir, 'docs/reusable-content/.gitbook/includes'));

const missing = new Set();
let changed = 0;
for (const path of paths) {
    const source = join(upstreamDir, path);
    if (!existsSync(source)) continue;
    const next = transform(readFileSync(source, 'utf8'));
    const target = join(forkDir, path);
    const current = existsSync(target) ? readFileSync(target, 'utf8') : null;
    if (current === next) continue;
    changed++;
    if (check) console.log(path);
    else writeFileSync(target, next);
}
console.error(`${changed} of ${paths.length} files ${check ? 'differ' : 'written'}; unknown reusable ids: ${[...missing].join(', ') || 'none'}`);

function transform(text) {
    let out = text;
    for (let pass = 0; pass < 3 && INCLUDE.test(out); pass++) {
        out = out.replace(INCLUDE, (line, id) => {
            const file = includeFiles.get(index.get(id));
            if (!file) {
                missing.add(id);
                return line;
            }
            return readFileSync(file, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').replace(/\n+$/, '');
        });
        INCLUDE.lastIndex = 0;
    }
    for (const [from, to] of Object.entries(SPACES)) out = out.replaceAll(`app.gitbook.com/s/${from}`, `app.gitbook.com/s/${to}`);
    return out;
}
