import { Routes } from '@angular/router';
import { TipsComponent } from './app/tips.component';


export const routes: Routes = [
  { path: '', redirectTo: 'tips', pathMatch: 'full' },
  { path: 'tips', component: TipsComponent },
  { path: '**', redirectTo: 'tips' },
];
