import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CmsFacade } from '../core/services/cms.facade';
import { ThemeService } from '../core/services/theme.service';
import { UiTextService } from '../core/services/ui-text.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  it('keeps a usable navigation when the CMS menu is unavailable', () => {
    const cms = {
      language: {
        current: signal('pt'),
        items: signal([{ code: 'pt', name: 'Português', nativeName: 'Português', order: 1 }]),
        select: jasmine.createSpy('select'),
      },
      page: () => signal(null),
    };

    const labels: Record<string, string> = {
      'nav.about': 'Empresa',
      'nav.services': 'Serviços',
      'nav.product': 'oCuBo6D',
      'nav.contact': 'Contactos',
    };

    TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CmsFacade, useValue: cms },
        { provide: ThemeService, useValue: { toggle: jasmine.createSpy('toggle') } },
        { provide: UiTextService, useValue: { text: (key: string) => labels[key] ?? key } },
      ],
    });

    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('.nav-links a'));

    expect(links.map((link) => link.textContent?.trim())).toEqual([
      'Empresa',
      'Serviços',
      'oCuBo6D',
      'Contactos',
    ]);
  });
});
