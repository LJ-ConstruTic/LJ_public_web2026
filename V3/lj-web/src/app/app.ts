import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';

type Dictionary = Record<string, string>;
@Component({selector:'app-root', standalone:true, imports:[FormsModule], templateUrl:'./app.html'})
export class AppComponent {
    private http = inject(HttpClient);
    language = signal('pt-AO');
    dictionary = signal<Dictionary>({});
    fallback: Dictionary = {};
    revision = 0;
    dark = false;
    users = 5;
    hosting = 'cloud';
    modules = ['Comercial','Finanças','Projectos','RH','Stock','Administração'];
    selected = new Set<number>([0]);
    constructor() { void this.load('pt-AO'); }
    async load(language: string) {
        const revision = ++this.revision;
        try {
            if (!Object.keys(this.fallback).length) {
                this.fallback = await firstValueFrom(this.http.get<Dictionary>('i18n/pt-AO.json'));
            }
            const config = await firstValueFrom(this.http.get<{provider:string; apiBaseUrl:string}>('config.json'));
            const local = await firstValueFrom(this.http.get<Dictionary>(`i18n/${language}.json`));
            let remote: Dictionary = {};
            if (config.provider === 'api' && config.apiBaseUrl) {
                try { remote = await firstValueFrom(this.http.get<Dictionary>(`${config.apiBaseUrl}/translations/${language}`)); } catch { /* Local fallback */ }
            }
            if (revision !== this.revision) return;
            this.dictionary.set({...this.fallback,...local,...remote});
            this.language.set(language);
            document.documentElement.lang = language;
        } catch { if (revision === this.revision) this.dictionary.set(this.fallback); }
    }
    t(key:string) { return this.dictionary()[key] ?? key; }
    toggle(index:number) { if (this.selected.has(index)) this.selected.delete(index); else this.selected.add(index); }
    get estimate() { return (this.hosting === 'cloud' ? 25000 : 45000) + Math.min(1000, Math.max(1, Math.floor(this.users || 1)))*2500 + this.selected.size*7500; }
    get formatted() { return new Intl.NumberFormat('pt-AO').format(this.estimate) + ' Kz'; }
    get request() { return `mailto:?subject=${encodeURIComponent('oCuBo6D — '+this.t('quote'))}&body=${encodeURIComponent(`${this.t('users')}: ${this.users}\n${this.t('hosting')}: ${this.hosting}\n${[...this.selected].map(i=>this.t('m'+i)).join(', ')}\n${this.formatted}`)}`; }
}
