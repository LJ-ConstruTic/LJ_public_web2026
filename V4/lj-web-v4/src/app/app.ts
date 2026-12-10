import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { I18n } from './i18n';
@Component({selector:'app-root',standalone:true,imports:[RouterLink,RouterLinkActive,RouterOutlet],templateUrl:'./app.html'})
export class AppComponent {
    i = inject(I18n);
    dark = false;
    menu = false;
    nav = ['empresa','construcao','tecnologia','produtos','projectos','simuladores','contactos'];
    constructor(){ void this.i.load('pt-AO'); }
    changeLanguage(event:Event){ void this.i.load((event.target as HTMLSelectElement).value); }
}
