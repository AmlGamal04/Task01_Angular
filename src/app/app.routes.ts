import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { ContactComponent } from './components/contact/contact.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home',
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About',
  },
  {
    path: 'portfolio',
    component: PortfolioComponent,
    title: 'Portfolio',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'contact',
  },
  {
    path: 'notfound',
    component: NotFoundComponent,
    title: '404',
  },
  {
    path: '**',
    component:NotFoundComponent,
    title: '404',
  },
];
