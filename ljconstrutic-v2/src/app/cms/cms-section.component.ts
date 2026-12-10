import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CmsBlock } from '../core/models/cms.models';
import { firstImage, stringProperty, textChildren } from '../core/utils/content.utils';
import { safeLinkUrl, safeMediaUrl } from '../core/utils/url.utils';
import { RevealDirective } from '../shared/reveal.directive';
import { ContactFormComponent } from '../shared/contact-form.component';
import { resolveSectionKind } from './block-registry';

@Component({
  selector: 'app-cms-section',
  standalone: true,
  imports: [RevealDirective, ContactFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cms-section.component.html',
  styleUrl: './cms-section.component.scss',
})
export class CmsSectionComponent {
  readonly block = input.required<CmsBlock>();
  readonly kind = computed(() => resolveSectionKind(this.block()));
  readonly sectionId = computed(() => stringProperty(this.block(), 'section') ?? this.block().key);
  readonly eyebrow = computed(() => stringProperty(this.block(), 'eyebrow'));
  readonly imageUrl = computed(() => safeMediaUrl(firstImage(this.block())?.url));
  readonly paragraphs = computed(() => textChildren(this.block()));
  readonly actions = computed(() => this.block().children.filter((child) => child.type === 'link'));
  readonly cards = computed(() =>
    this.block().children.filter((child) => !['text', 'link'].includes(child.type)),
  );

  imageFor(block: CmsBlock): string | null {
    return safeMediaUrl(firstImage(block)?.url);
  }

  mediaWidthFor(block: CmsBlock): number | null {
    return firstImage(block)?.width ?? null;
  }

  mediaHeightFor(block: CmsBlock): number | null {
    return firstImage(block)?.height ?? null;
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (image.dataset['fallbackApplied']) return;
    image.dataset['fallbackApplied'] = 'true';
    image.src = '/img/image-placeholder.svg';
    image.alt = '';
    image.classList.add('is-placeholder');
  }

  descriptionFor(block: CmsBlock): string | null {
    return textChildren(block)[0]?.content ?? null;
  }

  linkFor(block: CmsBlock): string | null {
    const explicit = safeLinkUrl(stringProperty(block, 'url'));
    if (explicit) return explicit;
    const productId = stringProperty(block, 'productId');
    const page = stringProperty(block, 'page');
    if (!productId) return null;
    return page === 'page-product' || this.kind() === 'product-showcase'
      ? `/product-detail/${encodeURIComponent(productId)}`
      : `/service-detail/${encodeURIComponent(productId)}`;
  }
}
