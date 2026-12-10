import { safeLinkUrl, safeMediaUrl } from './url.utils';

describe('URL validation', () => {
  it('accepts relative and HTTPS media', () => {
    expect(safeMediaUrl('/img/photo.webp')).toBe('/img/photo.webp');
    expect(safeMediaUrl('https://media.example/photo.webp')).toBe('https://media.example/photo.webp');
  });

  it('rejects executable protocols', () => {
    expect(safeMediaUrl('javascript:alert(1)')).toBeNull();
    expect(safeLinkUrl('data:text/html,test')).toBeNull();
  });

  it('accepts approved contact protocols', () => {
    expect(safeLinkUrl('mailto:hello@example.com')).toBe('mailto:hello@example.com');
    expect(safeLinkUrl('tel:+244000000000')).toBe('tel:+244000000000');
  });
});
