import { getPreviewPage } from './preview-content.fixture';

describe('development preview fixture', () => {
  it('marks Umbundu content as Portuguese fallback', () => {
    const response = getPreviewPage('page-home', 'umb');
    expect(response.page.language).toBe('pt');
    expect(response.page.fallbackLanguage).toBe('pt');
  });

  it('keeps stable CMS section identifiers', () => {
    const response = getPreviewPage('page-home', 'en');
    expect(response.page.sections[0]?.blocks.map((block) => block.id)).toContain('services');
  });
});
