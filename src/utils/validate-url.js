const DEFAULT_PROTOCOLS = ['http:', 'https:'];

/**
 * Validates whether a string is a well-formed URL with an allowed protocol.
 *
 * @param {unknown} value - The value to validate
 * @param {object} [options]
 * @param {string[]} [options.protocols=['http:', 'https:']] - Allowed URL protocols
 * @returns {boolean}
 */
export function isValidUrl(value, options = {}) {
  const { protocols = DEFAULT_PROTOCOLS } = options;

  if (typeof value !== 'string' || value.trim() === '') {
    return false;
  }

  try {
    const url = new URL(value.trim());
    return protocols.includes(url.protocol) && url.hostname.length > 0;
  } catch {
    return false;
  }
}

/**
 * Parses a URL string when valid, otherwise returns null.
 *
 * @param {unknown} value - The value to parse
 * @param {object} [options]
 * @param {string[]} [options.protocols=['http:', 'https:']] - Allowed URL protocols
 * @returns {URL | null}
 */
export function parseUrl(value, options = {}) {
  if (!isValidUrl(value, options)) {
    return null;
  }

  return new URL(value.trim());
}
