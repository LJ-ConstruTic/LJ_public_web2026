import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UiTextService } from './core/services/ui-text.service';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip-link" href="#main-content">{{ ui.text('skip.content') }}</a>
    <app-header />
    <main id="main-content"><router-outlet /></main>
    <app-footer />
  `,
})
export class AppComponent {
  readonly ui = inject(UiTextService);
}
