import { ChangeDetectionStrategy, Component, computed, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { pageBlocks, stringProperty } from '../core/utils/content.utils';
import { safeLinkUrl } from '../core/utils/url.utils';
import { CmsFacade } from '../core/services/cms.facade';
import { ThemeService } from '../core/services/theme.service';
import { UiTextService } from '../core/services/ui-text.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly cms = inject(CmsFacade);
  readonly theme = inject(ThemeService);
  readonly ui = inject(UiTextService);
  readonly open = signal(false);
  readonly scrolled = signal(false);
  readonly progress = signal(0);
  private readonly menuPage = this.cms.page('page-menu');
  readonly menuItems = computed(() => {
    const cmsItems = pageBlocks(this.menuPage())
      .filter((block) => ['link', 'text'].includes(block.type))
      .map((block) => ({
        id: block.id,
        label: block.content ?? '',
        url: safeLinkUrl(stringProperty(block, 'url')),
      }))
      .filter((item) => item.label && item.url);

    if (cmsItems.length) return cmsItems;

    return [
      { id: 'shell-about', label: this.ui.text('nav.about'), url: '/about/about-detail' },
      { id: 'shell-services', label: this.ui.text('nav.services'), url: '/#our-services' },
      { id: 'shell-product', label: this.ui.text('nav.product'), url: '/product-detail/ocubo6d' },
      { id: 'shell-contact', label: this.ui.text('nav.contact'), url: '/#contact' },
    ];
  });

  @HostListener('window:scroll')
  onScroll(): void {
    const root = document.documentElement;
    const available = root.scrollHeight - root.clientHeight;
    this.scrolled.set(root.scrollTop > 12);
    this.progress.set(available > 0 ? Math.min(100, (root.scrollTop / available) * 100) : 0);
  }

  onLanguageChange(event: Event): void {
    this.cms.language.select((event.target as HTMLSelectElement).value);
    this.open.set(false);
  }
}
