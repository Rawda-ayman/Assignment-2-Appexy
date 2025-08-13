import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Notfound } from './components/notfound/notfound';

export const routes: Routes = [
    {path:"",redirectTo:"home",pathMatch:'full',title:"home"}, 
    {path:"home",component:Home,title:"home"},
    {path:"about",component:About,title:"about"},
    {path:"contact",component:Contact,title:"contact"},
    {path:"**",component:Notfound,title:"notfound page"}
];
