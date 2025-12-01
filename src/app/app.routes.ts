import { Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth.component';
import { TestEndpointsComponent } from './features/test-endpoints/test-endpoints.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  { path: 'test-ep', component: TestEndpointsComponent },
  // { path: '**', pathMatch: 'full', component: AuthComponent },
];
