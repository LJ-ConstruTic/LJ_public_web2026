import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, take } from 'rxjs';
import { environment } from '../../environments/environment';
import { ContactRequest } from '../core/models/cms.models';
import { CmsApiService } from '../core/services/cms-api.service';
import { UiTextService } from '../core/services/ui-text.service';
import { TurnstileComponent } from './turnstile.component';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [ReactiveFormsModule, TurnstileComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="contact-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <div class="field-grid">
        <label>
          <span>{{ ui.text('contact.name') }}</span>
          <input formControlName="name" autocomplete="name" />
          @if (invalid('name')) { <small class="field-error">{{ ui.text('contact.required') }}</small> }
        </label>
        <label>
          <span>{{ ui.text('contact.phone') }}</span>
          <input formControlName="phone" autocomplete="tel" inputmode="tel" />
        </label>
      </div>
      <label>
        <span>{{ ui.text('contact.email') }}</span>
        <input formControlName="email" autocomplete="email" inputmode="email" />
        @if (invalid('email')) {
          <small class="field-error">{{ form.controls.email.hasError('email') ? ui.text('contact.emailError') : ui.text('contact.required') }}</small>
        }
      </label>
      <label>
        <span>{{ ui.text('contact.message') }}</span>
        <textarea formControlName="message" rows="5"></textarea>
        @if (invalid('message')) { <small class="field-error">{{ ui.text('contact.required') }}</small> }
      </label>
      <label class="website-field" aria-hidden="true">
        Website
        <input formControlName="website" tabindex="-1" autocomplete="off" />
      </label>

      @if (captchaEnabled) {
        <app-turnstile [siteKey]="turnstileSiteKey" (tokenChange)="setCaptcha($event)" />
      }

      <div class="form-footer">
        <button class="button button--primary" type="submit" [disabled]="sending()">
          {{ sending() ? ui.text('contact.sending') : ui.text('contact.send') }}
        </button>
        <div class="form-status" aria-live="polite">
          @if (sent()) { <p class="success">{{ ui.text('contact.success') }}</p> }
          @if (error()) { <p class="field-error">{{ ui.text('contact.error') }}</p> }
        </div>
      </div>
    </form>
  `,
  styleUrl: './contact-form.component.scss',
})
export class ContactFormComponent {
  readonly ui = inject(UiTextService);
  private readonly api = inject(CmsApiService);
  private readonly fb = inject(FormBuilder);
  private readonly turnstile = viewChild(TurnstileComponent);
  readonly captchaEnabled = environment.captchaEnabled;
  readonly turnstileSiteKey = environment.turnstileSiteKey;
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly error = signal(false);
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: [''],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.maxLength(4000)]],
    website: [''],
    captchaToken: ['', this.captchaEnabled ? Validators.required : []],
  });

  invalid(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitted());
  }

  setCaptcha(token: string): void {
    this.form.controls.captchaToken.setValue(token);
  }

  submit(): void {
    this.submitted.set(true);
    this.sent.set(false);
    this.error.set(false);
    if (this.form.invalid || this.sending()) return;

    this.sending.set(true);
    const value = this.form.getRawValue();
    const payload: ContactRequest = {
      name: value.name.trim(),
      phone: value.phone.trim(),
      email: value.email.trim(),
      message: value.message.trim(),
      website: value.website,
      captchaToken: value.captchaToken,
    };

    this.api
      .submitContact(payload)
      .pipe(take(1), finalize(() => this.sending.set(false)))
      .subscribe({
        next: () => {
          this.sent.set(true);
          this.submitted.set(false);
          this.form.reset({ name: '', phone: '', email: '', message: '', website: '', captchaToken: '' });
          this.turnstile()?.reset();
        },
        error: () => {
          this.error.set(true);
          this.turnstile()?.reset();
        },
      });
  }
}
