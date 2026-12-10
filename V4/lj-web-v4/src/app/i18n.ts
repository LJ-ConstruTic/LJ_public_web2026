import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
type Dictionary = Record<string,string>;
@Injectable({providedIn:'root'})
export class I18n {
    private http = inject(HttpClient);
    language = signal('pt-AO');
    dictionary = signal<Dictionary>({});
    private revision = 0;
    async load(language: string) {
        const revision = ++this.revision;
        const read = (url:string): Promise<Dictionary> => firstValueFrom(this.http.get<Dictionary>(url)).catch(()=>({}));
        const [base, local, config] = await Promise.all([read('i18n/pt-AO.json'),read(`i18n/${language}.json`),read('config.json')]);
        let remote: Dictionary = {};
        if (config['provider']==='api' && config['apiBaseUrl']) {
            remote = await read(`${config['apiBaseUrl']}/translations/${language}`);
        }
        if (revision !== this.revision) return;
        this.dictionary.set({...base,...local,...remote});
        this.language.set(language);
        document.documentElement.lang = language;
    }
    t(key:string) { return this.dictionary()[key] ?? key; }
}
