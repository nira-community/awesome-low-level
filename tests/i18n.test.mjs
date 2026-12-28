import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { getLanguage, languageUrl, translatedPath, translateUi } from '../www/scripts/i18n.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const canonical = [...read('README.md').matchAll(/^ *- \[[^\]]+\]\((docs\/[^)]+\.md)\)$/gm)].map((match) => match[1]);

test('language switches preserve public route hashes and unrelated query parameters', () => {
  const english = 'https://example.com/wiki/?ref=nav#what-is-low-level-programming-';
  const tamil = languageUrl(english, 'ta');
  assert.equal(getLanguage(tamil), 'ta');
  assert.equal(new URL(tamil).hash, new URL(english).hash);
  assert.equal(new URL(tamil).searchParams.get('ref'), 'nav');
  assert.equal(languageUrl(tamil, 'en'), english);
  assert.equal(getLanguage('https://example.com/?lang=unknown'), 'en');
  assert.equal(translatedPath('README.md', 'ta'), 'docs/translations/ta/home.md');
  assert.equal(translateUi('en', 'Contents'), 'Contents');
  assert.notEqual(translateUi('ta', 'Contents'), 'Contents');
});

test('Hindi is selectable and uses its own homepage and interface', () => {
  const url = languageUrl('https://example.com/wiki/#roadmap', 'hi');
  assert.equal(getLanguage(url), 'hi');
  assert.equal(new URL(url).hash, '#roadmap');
  assert.equal(translatedPath('README.md', 'hi'), 'docs/translations/hi/home.md');
  assert.match(read(translatedPath('README.md', 'hi')), /[\u0900-\u097F]/);
  assert.match(translateUi('hi', 'Contents'), /[\u0900-\u097F]/);
  assert.match(read('www/index.html'), /<option value="hi" lang="hi">/);
});

test('Tamil has a static translation and navigation label for every English page', () => {
  const labels = JSON.parse(read('docs/translations/ta/labels.json'));
  assert.deepEqual(Object.keys(labels).sort(), [...canonical].sort());
  assert.match(read(translatedPath('README.md', 'ta')), /[\u0B80-\u0BFF]/);
  for (const path of canonical) {
    const translated = translatedPath(path, 'ta');
    assert.ok(existsSync(resolve(root, translated)), translated);
    const english = read(path);
    const tamil = read(translated);
    assert.match(tamil, /^#{1,6} .+/);
    assert.match(tamil, /[\u0B80-\u0BFF]/, translated);
    assert.equal(tamil.split(/\r?\n/)[0].replace(/^#+\s+/, ''), labels[path]);
    assert.doesNotMatch(tamil, /XXZ\d+ZXX|LINK\d+X|programmingZXX/, translated);
    const blocks = (text) => [...text.matchAll(/```[\s\S]*?```/g)].map(([block]) => block.replaceAll('\r\n', '\n'));
    assert.deepEqual(blocks(tamil), blocks(english), `Code blocks changed: ${path}`);
    const links = (text) => [...text.replace(/```[\s\S]*?```/g, '').matchAll(/\]\((<?(?:[^()\n]|\([^()\n]*\))+>?)\)/g)].map(([, link]) => link).sort();
    assert.deepEqual(links(tamil), links(english), `Links changed: ${path}`);
    const media = (text) => [...text.matchAll(/<(?:img|video|source)\b[^>]*>/g)].map(([tag]) => tag);
    assert.deepEqual(media(tamil), media(english), `Media changed: ${path}`);
  }
});
