import { Routes } from '@angular/router';
import { HomeComponent } from './home';
import { GalleryComponent } from './gallery';
import { AboutComponent } from './about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
