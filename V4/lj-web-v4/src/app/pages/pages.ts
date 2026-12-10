import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { I18n } from '../i18n';
@Component({standalone:true,imports:[RouterLink],templateUrl:'home.html'})
export class HomePage { i=inject(I18n); }
@Component({standalone:true,imports:[RouterLink],templateUrl:'content.html'})
export class ContentPage {
    i=inject(I18n);
    route=inject(ActivatedRoute);
    get id():string { return this.route.snapshot.data['id']; }
    get items():string[] { return (this.i.t(this.id+'.items')).split('|').filter(x=>x.length>0 && x!==this.id+'.items'); }
    get image(){return ['construcao','projectos'].includes(this.id)?'construction': ['tecnologia','produtos','ocubo6d','simuladores'].includes(this.id)?'technology':'architecture';}
}
@Component({standalone:true,imports:[FormsModule,RouterLink],templateUrl:'quote.html'})
export class QuotePage {
    i=inject(I18n); name=''; email=''; area='construcao'; message='';
    download(){const content=`${this.i.t('name')}: ${this.name}\nEmail: ${this.email}\n${this.i.t('servicos')}: ${this.i.t(this.area)}\n${this.message}`; const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a');a.href=url;a.download='pedido-ljconstrutic.txt';a.click();URL.revokeObjectURL(url);}
}
@Component({standalone:true,imports:[FormsModule,RouterLink],templateUrl:'simulator.html'})
export class SimulatorPage {
    i=inject(I18n); users=5; hosting='cloud'; modules=['m0','m1','m2','m3','m4','m5']; selected=new Set(['m0']);
    toggle(m:string){if(this.selected.has(m))this.selected.delete(m);else this.selected.add(m);}
    get count(){return Math.min(1000,Math.max(1,Math.floor(this.users||1)));}
    get total(){return (this.hosting==='cloud'?25000:45000)+this.count*2500+this.selected.size*7500;}
    get formatted(){return new Intl.NumberFormat('pt-AO').format(this.total)+' Kz';}
    download(){const url=URL.createObjectURL(new Blob([`oCuBo6D\n${this.hosting}\n${this.count}\n${[...this.selected].map(m=>this.i.t(m)).join(', ')}\n${this.formatted}\n${this.i.t('demoPrice')}`],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='ocubo6d-estimativa.txt';a.click();URL.revokeObjectURL(url);}
}
