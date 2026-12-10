import { CmsBlock, CmsPage } from '../models/cms.models';
import { normalisePage, orderedBlocks, pageBlocks } from './content.utils';

function testBlock(id: string, order: number, children: CmsBlock[] = []): CmsBlock {
  return { id, key: id, type: 'text', htmlTag: null, order, content: id, altText: null, ariaLabel: null, properties: {}, media: [], children };
}

describe('content utilities', () => {
  it('orders nested blocks without mutating input', () => {
    const input = [testBlock('second', 2), testBlock('first', 1, [testBlock('child-b', 2), testBlock('child-a', 1)])];
    const result = orderedBlocks(input);
    expect(result.map((block) => block.id)).toEqual(['first', 'second']);
    expect(result[0]?.children.map((block) => block.id)).toEqual(['child-a', 'child-b']);
    expect(input[0]?.id).toBe('second');
  });

  it('excludes draft or inactive blocks', () => {
    const draft = testBlock('draft', 1); draft.properties = { status: 'draft' };
    const inactive = testBlock('inactive', 2); inactive.properties = { active: false };
    expect(orderedBlocks([draft, inactive, testBlock('public', 3)]).map((block) => block.id)).toEqual(['public']);
  });

  it('normalises and flattens page sections', () => {
    const page = { sections: [{ id: 's', key: 's', type: 'content', scope: 'page', order: 1, blocks: [testBlock('b', 1)] }] } as CmsPage;
    expect(pageBlocks(normalisePage(page))[0]?.id).toBe('b');
  });
});
