import { Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth.component';
import { TestEndpointsComponent } from './features/test-endpoints/test-endpoints.component';
import { authGuard } from './core/guard/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  { path: 'test-ep', component: TestEndpointsComponent, canActivate: [authGuard] },
  // { path: '**', pathMatch: 'full', component: AuthComponent },
];
