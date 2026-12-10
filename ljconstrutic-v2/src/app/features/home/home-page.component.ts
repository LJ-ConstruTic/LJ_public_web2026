import { ChangeDetectionStrategy, Component, computed, effect, inject, untracked } from '@angular/core';
import { CmsSectionComponent } from '../../cms/cms-section.component';
import { resolveSectionKind } from '../../cms/block-registry';
import { CmsFacade } from '../../core/services/cms.facade';
import { SeoService } from '../../core/services/seo.service';
import { UiTextService } from '../../core/services/ui-text.service';
import { pageBlocks } from '../../core/utils/content.utils';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CmsSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  readonly cms = inject(CmsFacade);
  readonly ui = inject(UiTextService);
  private readonly seo = inject(SeoService);
  readonly page = this.cms.page('page-home');
  readonly state = this.cms.state('page-home');
  readonly blocks = computed(() => pageBlocks(this.page()).filter((block) => resolveSectionKind(block) !== 'unknown'));
  readonly hero = computed(() => this.blocks().find((block) => resolveSectionKind(block) === 'hero') ?? null);
  readonly sections = computed(() => this.blocks().filter((block) => block.id !== this.hero()?.id));

  constructor() {
    effect(() => {
      this.cms.language.current();
      untracked(() => {
        this.cms.loadPage('page-home');
        this.cms.loadPage('page-contact');
      });
    });
    effect(() => {
      const page = this.page();
      if (page) this.seo.apply(page);
    });
  }
}
