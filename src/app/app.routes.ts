import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.page';
import { NewPageComponent } from './pages/new/new.page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePageComponent },
  { path: 'new', component: NewPageComponent }
];
