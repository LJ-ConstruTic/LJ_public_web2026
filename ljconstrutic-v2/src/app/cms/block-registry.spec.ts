import { CmsBlock } from '../core/models/cms.models';
import { resolveSectionKind } from './block-registry';

function block(type: string, properties: Record<string, unknown> = {}): CmsBlock {
  return { id: 'id', key: 'key', type, htmlTag: null, order: 1, content: null, altText: null, ariaLabel: null, properties, media: [], children: [] };
}

describe('CMS block registry', () => {
  it('maps legacy section keys to supported renderers', () => {
    expect(resolveSectionKind(block('group', { section: 'carousel' }))).toBe('hero');
    expect(resolveSectionKind(block('group', { section: 'our-services' }))).toBe('service-grid');
  });

  it('omits unknown types safely', () => {
    expect(resolveSectionKind(block('remote-component-name'))).toBe('unknown');
  });
});
