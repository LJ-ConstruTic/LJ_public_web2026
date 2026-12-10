import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiTextService } from '../../core/services/ui-text.service';

@Component({ selector: 'app-not-found', standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush, template: `<main class="not-found"><div><span>404</span><h1>{{ ui.text('notFound.title') }}</h1><p>{{ ui.text('notFound.body') }}</p><a class="button button--primary" routerLink="/">{{ ui.text('notFound.home') }}</a></div></main>`, styles: `.not-found{min-height:75svh;display:grid;place-items:center;padding:8rem 1.2rem 4rem;text-align:center;background:var(--color-navy);color:#fff}.not-found span{display:block;color:#9de0dc;font-size:clamp(5rem,18vw,11rem);font-weight:700;line-height:.82;letter-spacing:-.065em}.not-found h1{font-size:clamp(2rem,5vw,4rem);margin:1rem 0}.not-found p{color:#ffffffaa;margin-bottom:2rem}` })
export class NotFoundComponent { readonly ui = inject(UiTextService); }
