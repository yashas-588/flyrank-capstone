import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isValidUrl, parseUrl } from '../../src/utils/validate-url.js';

describe('isValidUrl', () => {
  it('returns true for valid http and https URLs', () => {
    assert.equal(isValidUrl('https://example.com'), true);
    assert.equal(isValidUrl('http://example.com/path?query=1'), true);
    assert.equal(isValidUrl('https://localhost:3000'), true);
    assert.equal(isValidUrl('  https://example.com  '), true);
  });

  it('returns false for invalid or unsupported values', () => {
    assert.equal(isValidUrl(''), false);
    assert.equal(isValidUrl('   '), false);
    assert.equal(isValidUrl(null), false);
    assert.equal(isValidUrl(undefined), false);
    assert.equal(isValidUrl('not-a-url'), false);
    assert.equal(isValidUrl('http://'), false);
    assert.equal(isValidUrl('javascript:alert(1)'), false);
    assert.equal(isValidUrl('ftp://example.com'), false);
  });

  it('accepts custom protocols when configured', () => {
    assert.equal(
      isValidUrl('ftp://example.com', { protocols: ['ftp:'] }),
      true,
    );
  });
});

describe('parseUrl', () => {
  it('returns a URL object for valid input', () => {
    const url = parseUrl('https://example.com/docs?page=1');

    assert.ok(url instanceof URL);
    assert.equal(url.hostname, 'example.com');
    assert.equal(url.pathname, '/docs');
    assert.equal(url.search, '?page=1');
  });

  it('returns null for invalid input', () => {
    assert.equal(parseUrl('invalid'), null);
    assert.equal(parseUrl(''), null);
  });
});
