import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CmsSectionComponent } from '../../cms/cms-section.component';
import { resolveSectionKind } from '../../cms/block-registry';
import { CmsFacade } from '../../core/services/cms.facade';
import { SeoService } from '../../core/services/seo.service';
import { UiTextService } from '../../core/services/ui-text.service';
import { pageBlocks } from '../../core/utils/content.utils';

@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [CmsSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrl: './content-page.component.scss',
})
export class ContentPageComponent {
  readonly cms = inject(CmsFacade);
  readonly ui = inject(UiTextService);
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  readonly slug = computed(() => this.route.snapshot.data['slug'] as string || this.route.snapshot.paramMap.get('slug') || 'page-home');
  readonly page = computed(() => this.cms.page(this.slug())());
  readonly state = computed(() => this.cms.state(this.slug())());
  readonly blocks = computed(() => pageBlocks(this.page()).filter((block) => resolveSectionKind(block) !== 'unknown'));

  constructor() {
    effect(() => {
      const slug = this.slug();
      this.cms.language.current();
      untracked(() => this.cms.loadPage(slug));
    });
    effect(() => { const page = this.page(); if (page) this.seo.apply(page); });
  }
}
