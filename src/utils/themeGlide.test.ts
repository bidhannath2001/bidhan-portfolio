import assert from 'node:assert/strict';
import test from 'node:test';
import { getPageTheme, PAGE_THEMES } from './themeGlide.ts';

test('PAGE_THEMES matches exact 8-page Dark Espresso to Soft Limestone hex sequence', () => {
  assert.deepEqual(
    PAGE_THEMES.map((p) => p.bgHex),
    [
      '#17130F',
      '#282019',
      '#403126',
      '#625044',
      '#897667',
      '#B09B84',
      '#D6C6AF',
      '#F0E9DD',
    ]
  );
  assert.deepEqual(
    PAGE_THEMES.map((p) => p.label),
    ['HOME', 'ABOUT', 'MY WORK', 'SKILLS', 'CP', 'RESEARCH', 'JOURNEY', 'CONTACT']
  );
});

test('dark pages use Soft Limestone ink and bright pages use Dark Espresso ink', () => {
  assert.equal(getPageTheme('home').isLight, false);
  assert.equal(getPageTheme('home').textHex, '#F0E9DD');
  assert.equal(getPageTheme('skills').isLight, false);
  assert.equal(getPageTheme('cp').isLight, true);
  assert.equal(getPageTheme('cp').textHex, '#17130F');
  assert.equal(getPageTheme('research').textHex, '#17130F');
  assert.equal(getPageTheme('journey').textHex, '#17130F');
  assert.equal(getPageTheme('contact').textHex, '#17130F');
});

test('getPageTheme falls back to home for unknown ids', () => {
  assert.equal(getPageTheme('missing').id, 'home');
});
