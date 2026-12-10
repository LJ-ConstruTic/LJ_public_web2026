import { CmsBlock, CmsPage, CmsSection, MediaItem } from '../models/cms.models';

const MAX_BLOCK_DEPTH = 5;

export function orderedBlocks(blocks: readonly CmsBlock[]): CmsBlock[] {
  return [...blocks]
    .filter(isPublicBlock)
    .sort((first, second) => first.order - second.order)
    .map((block) => ({
      ...block,
      media: orderedMedia(block.media),
      children: orderedBlocksAtDepth(block.children, 1),
    }));
}

function orderedBlocksAtDepth(blocks: readonly CmsBlock[], depth: number): CmsBlock[] {
  if (depth >= MAX_BLOCK_DEPTH) {
    return [];
  }

  return [...blocks]
    .filter(isPublicBlock)
    .sort((first, second) => first.order - second.order)
    .map((block) => ({
      ...block,
      media: orderedMedia(block.media),
      children: orderedBlocksAtDepth(block.children, depth + 1),
    }));
}

function orderedMedia(media: readonly MediaItem[]): MediaItem[] {
  return [...media].sort((first, second) => first.order - second.order);
}

function isPublicBlock(block: CmsBlock): boolean {
  const status = block.properties['status'];
  return (
    block.properties['active'] !== false &&
    block.properties['published'] !== false &&
    status !== 'draft'
  );
}

export function normalisePage(page: CmsPage): CmsPage {
  const sections: CmsSection[] = [...(page.sections ?? [])]
    .sort((first, second) => first.order - second.order)
    .map((section) => ({ ...section, blocks: orderedBlocks(section.blocks ?? []) }));

  return { ...page, sections };
}

export function pageBlocks(page: CmsPage | null): CmsBlock[] {
  return page?.sections.flatMap((section) => section.blocks) ?? [];
}

export function textChildren(block: CmsBlock): CmsBlock[] {
  return block.children.filter((child) => ['text', 'rich-text', 'paragraph'].includes(child.type));
}

export function firstImage(block: CmsBlock): MediaItem | null {
  const ownImage = block.media.find((item) => item.type === 'image' || item.mimeType?.startsWith('image/'));
  if (ownImage) return ownImage;

  for (const child of block.children) {
    const childImage = firstImage(child);
    if (childImage) return childImage;
  }

  return null;
}

export function stringProperty(block: CmsBlock, key: string): string | null {
  const value = block.properties[key];
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}
