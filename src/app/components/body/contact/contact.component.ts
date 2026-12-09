import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { environment } from '../../../../environments/environments';
import { SafePipe } from '../../../../utils/pipes/safe-iframe.pipe';
import { Block } from '../../../core/model/component-dto';
import { ContactRequest } from '../../../core/model/contact-dto';
import { CookiePreferencesService } from '../../../core/services/cookie-preferences.service';
import { ContactStore } from '../../../store/body/contact.store';
import { ComponentAppStore } from '../../../store/component/component.store';
import { LanguageStore } from '../../../store/language/language.store';
import { TurnstileComponent } from './turnstile.component';

@Component({
  selector: 'contact',
  standalone: true,
  imports: [
    CommonModule,
    InputTextModule,
    ButtonModule,
    SafePipe,
    ReactiveFormsModule,
    RouterLink,
    TurnstileComponent,
  ],
  providers: [ContactStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly cookiePreferences = inject(CookiePreferencesService);
  readonly block = input.required<Block>();
  private readonly componentStore = inject(ComponentAppStore);
  private readonly languageStore = inject(LanguageStore);
  private readonly contactStore = inject(ContactStore);
  private readonly fb = inject(FormBuilder);
  private readonly turnstile = viewChild(TurnstileComponent);
  private requestInFlight = false;

  private readonly contactPageSections = this.componentStore.getSectionsBySlug('page-contact');

  readonly captchaEnabled = environment.captchaEnabled;
  readonly turnstileSiteKey = environment.turnstileSiteKey;
  readonly sending = this.contactStore.$sending;
  readonly sent = this.contactStore.$sent;
  readonly errorMessage = this.contactStore.$errorMessage;
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
    website: [''],
    captchaToken: ['', this.captchaEnabled ? Validators.required : []],
  });

  constructor() {
    effect(() => {
      const lang = this.languageStore.$selectedCodeLang();
      if (!lang) return;

      untracked(() => {
        this.componentStore.loadPageBySlug({ slug: 'page-contact', lang });
      });
    });

    effect(() => {
      const sentSuccessfully = this.contactStore.$sent();
      if (sentSuccessfully) {
        this.form.reset({
          name: '',
          phone: '',
          email: '',
          message: '',
          website: '',
          captchaToken: '',
        });
        this.submitted.set(false);
      }
    });

    effect(() => {
      const sending = this.contactStore.$sending();
      if (sending) {
        this.requestInFlight = true;
        return;
      }

      if (this.requestInFlight) {
        this.requestInFlight = false;
        untracked(() => this.resetCaptcha());
      }
    });
  }

  private readonly contactBlocks = computed(() => {
    const sections = this.contactPageSections();
    if (sections.length === 0) return [];
    return [...sections[0].blocks].sort((blockA, blockB) => blockA.order - blockB.order);
  });

  readonly labels = computed(() => ({
    title: this.findBySourceKey('contMoreInfo'),
    subtitle: this.findBySourceKey('contWeHelp'),
    name: this.findBySourceKey('contName'),
    phone: this.findBySourceKey('contTel'),
    email: this.findBySourceKey('contEmail'),
    message: this.findBySourceKey('contMessage'),
    btnSend: this.findBySourceKey('btnSendContactForm'),
    mapUrl: this.getMapUrl(),
  }));

  hasError(field: string): boolean {
    const control = this.form.get(field);
    return !!control && control.invalid && (control.touched || this.submitted());
  }

  onCaptchaTokenChange(token: string): void {
    this.form.controls.captchaToken.setValue(token);
    this.form.controls.captchaToken.updateValueAndValidity();
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid || this.sending()) return;

    const values = this.form.getRawValue();
    const request: ContactRequest = {
      name: values.name,
      phone: values.phone,
      email: values.email,
      message: values.message,
      website: values.website,
      captchaToken: values.captchaToken,
    };

    this.contactStore.submitContactForm(request);
  }

  private findBySourceKey(sourceKey: string): string {
    const block = this.contactBlocks().find(
      (candidate) => candidate.properties['sourceKey'] === sourceKey,
    );
    return block?.content ?? '';
  }

  private getMapUrl(): string {
    const imageBlock = this.contactBlocks().find(
      (block) => block.type === 'image' && block.media.length > 0,
    );
    return imageBlock?.media[0]?.url ?? '';
  }

  private resetCaptcha(): void {
    this.form.controls.captchaToken.setValue('');
    this.form.controls.captchaToken.updateValueAndValidity();
    this.turnstile()?.reset();
  }
}
