import { Routes } from '@angular/router';
import { HomePage, ContentPage, QuotePage, SimulatorPage } from './pages/pages';
export const sections = ['empresa','construcao','tecnologia','servicos','produtos','ocubo6d','projectos','simuladores','noticias','carreiras','contactos','privacidade'];
export const routes: Routes = [
    {path:'',component:HomePage},
    ...sections.map(id=>({path:id,component:ContentPage,data:{id}})),
    {path:'simuladores/ocubo6d',component:SimulatorPage},
    {path:'orcamento',component:QuotePage},
    {path:'**',component:ContentPage,data:{id:'404'}}
];
