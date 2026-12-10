import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CmsSectionComponent } from '../../cms/cms-section.component';
import { CmsBlock } from '../../core/models/cms.models';
import { CmsFacade } from '../../core/services/cms.facade';
import { SeoService } from '../../core/services/seo.service';
import { pageBlocks, stringProperty } from '../../core/utils/content.utils';

function findBlock(blocks: CmsBlock[], id: string): CmsBlock | null {
  for (const block of blocks) {
    if (block.id === id || stringProperty(block, 'productId') === id) return block;
    const child = findBlock(block.children, id);
    if (child) return child;
  }
  return null;
}

@Component({
  selector: 'app-detail-page',
  standalone: true,
  imports: [CmsSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="detail-hero"><div class="shell"><p>LJConstruTic</p><h1>{{ target()?.content || page()?.title }}</h1></div></header>
    @if (target(); as selected) { <app-cms-section [block]="selected" /> }
    @else { @for (block of blocks(); track block.id) { <app-cms-section [block]="block" /> } }
  `,
  styles: `.detail-hero{padding:10rem 0 5rem;background:var(--color-navy);color:#fff}.detail-hero p{color:#9de0dc;font-size:.78rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase}.detail-hero h1{max-width:18ch;margin:.5rem 0;font-size:clamp(2.7rem,6.4vw,5.35rem);font-weight:650;line-height:1.03;letter-spacing:-.045em}`,
})
export class DetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly cms = inject(CmsFacade);
  private readonly seo = inject(SeoService);
  readonly slug = computed(() => this.route.snapshot.data['slug'] as string);
  readonly itemId = computed(() => this.route.snapshot.paramMap.get('id') ?? '');
  readonly page = computed(() => this.cms.page(this.slug())());
  readonly blocks = computed(() => pageBlocks(this.page()));
  readonly target = computed(() => findBlock(this.blocks(), this.itemId()));

  constructor() {
    effect(() => { const slug = this.slug(); this.cms.language.current(); untracked(() => this.cms.loadPage(slug)); });
    effect(() => { const page = this.page(); if (page) this.seo.apply(page); });
  }
}
