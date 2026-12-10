import { CmsBlock } from '../core/models/cms.models';
import { stringProperty } from '../core/utils/content.utils';

export type SectionKind =
  | 'hero'
  | 'editorial'
  | 'service-grid'
  | 'product-showcase'
  | 'statistics'
  | 'timeline'
  | 'gallery'
  | 'faq'
  | 'contact'
  | 'call-to-action'
  | 'rich-text'
  | 'unknown';

export const ALLOWED_BLOCK_TYPES = new Set([
  'hero',
  'heading',
  'text',
  'rich-text',
  'image',
  'link',
  'service-grid',
  'product-showcase',
  'gallery',
  'project-grid',
  'statistics',
  'timeline',
  'faq',
  'testimonials',
  'certifications',
  'contact',
  'call-to-action',
  'video',
  'downloads',
  'jobs',
  'group',
  'section',
]);

const LEGACY_SECTIONS: Record<string, SectionKind> = {
  carousel: 'hero',
  presentation: 'editorial',
  'our-services': 'service-grid',
  'our-products': 'product-showcase',
  strategy: 'editorial',
  goals: 'timeline',
  contact: 'contact',
};

const TYPE_SECTIONS: Record<string, SectionKind> = {
  hero: 'hero',
  'rich-text': 'rich-text',
  'service-grid': 'service-grid',
  'product-showcase': 'product-showcase',
  gallery: 'gallery',
  'project-grid': 'gallery',
  statistics: 'statistics',
  timeline: 'timeline',
  faq: 'faq',
  contact: 'contact',
  'call-to-action': 'call-to-action',
};

export function resolveSectionKind(block: CmsBlock): SectionKind {
  const sectionKey = stringProperty(block, 'section');
  if (sectionKey && LEGACY_SECTIONS[sectionKey]) return LEGACY_SECTIONS[sectionKey];
  return TYPE_SECTIONS[block.type] ?? (ALLOWED_BLOCK_TYPES.has(block.type) ? 'editorial' : 'unknown');
}
