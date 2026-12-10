import { TranslateService } from '@ngx-translate/core';
import { getBrowserLang } from './lang';

export function initI18n(translate: TranslateService): void {
  translate.setFallbackLang('pt');
  translate.use(getBrowserLang(translate));
}
