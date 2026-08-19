import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isValidUrl, parseUrl } from '../../src/utils/validate-url.js';

describe('isValidUrl', () => {
  it('accepts a valid https URL', () => {
    assert.equal(isValidUrl('https://example.com'), true);
  });

  it('accepts a valid http URL', () => {
    assert.equal(isValidUrl('http://example.com'), true);
  });

  it('rejects invalid non-URL strings', () => {
    assert.equal(isValidUrl('not-a-url'), false);
    assert.equal(isValidUrl('example.com'), false);
  });

  it('rejects empty and whitespace-only input', () => {
    assert.equal(isValidUrl(''), false);
    assert.equal(isValidUrl('   '), false);
    assert.equal(isValidUrl(null), false);
    assert.equal(isValidUrl(undefined), false);
  });

  it('accepts URLs with paths and query strings', () => {
    assert.equal(isValidUrl('https://example.com/docs?page=1'), true);
  });

  it('rejects unsupported protocols by default', () => {
    assert.equal(isValidUrl('ftp://example.com'), false);
    assert.equal(isValidUrl('javascript:alert(1)'), false);
  });

  it('accepts custom allowed protocols', () => {
    assert.equal(
      isValidUrl('ftp://example.com', { protocols: ['ftp:'] }),
      true,
    );
  });

  it('rejects URLs with a missing or invalid hostname', () => {
    assert.equal(isValidUrl('http://'), false);
    assert.equal(isValidUrl('https://'), false);
  });

  it('trims surrounding whitespace before validation', () => {
    assert.equal(isValidUrl('  https://example.com  '), true);
  });
});

describe('parseUrl', () => {
  it('returns a parsed URL for valid input', () => {
    const url = parseUrl('https://example.com/docs?page=1');

    assert.ok(url instanceof URL);
    assert.equal(url.hostname, 'example.com');
    assert.equal(url.pathname, '/docs');
    assert.equal(url.search, '?page=1');
  });

  it('returns null for invalid input', () => {
    assert.equal(parseUrl('invalid'), null);
    assert.equal(parseUrl(''), null);
    assert.equal(parseUrl('javascript:alert(1)'), null);
  });
});
