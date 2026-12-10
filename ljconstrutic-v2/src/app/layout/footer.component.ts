import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { environment } from '../../environments/environment';
import { CmsFacade } from '../core/services/cms.facade';
import { UiTextService } from '../core/services/ui-text.service';
import { pageBlocks, stringProperty } from '../core/utils/content.utils';
import { safeLinkUrl } from '../core/utils/url.utils';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly ui = inject(UiTextService);
  private readonly cms = inject(CmsFacade);
  private readonly page = this.cms.page('page-footer');
  readonly year = new Date().getFullYear();
  readonly isPreview = !environment.production;
  readonly summary = computed(() => pageBlocks(this.page()).find((block) => block.type === 'text')?.content ?? '');
  readonly links = computed(() => pageBlocks(this.page()).filter((block) => block.type === 'link').map((block) => ({ id: block.id, label: block.content ?? '', url: safeLinkUrl(stringProperty(block, 'url')) })).filter((link) => link.label && link.url));
}
