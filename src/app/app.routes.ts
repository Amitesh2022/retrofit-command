import { Routes } from '@angular/router';
import { Overview } from './overview';
import { Appointments } from './appointments';
import { Patients } from './patients';

export const routes: Routes = [
  { path: '', component: Overview, title: 'RetrofitCommand overview' },
  { path: 'projects', component: Appointments, title: 'RetrofitCommand projects' },
  { path: 'assets', component: Patients, title: 'RetrofitCommand assets' },
  { path: '**', redirectTo: '' },
];
