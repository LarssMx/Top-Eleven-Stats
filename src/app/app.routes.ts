import { Routes } from '@angular/router';
import { AuthComponent } from './features/auth/auth.component';
import { TestEndpointsComponent } from './features/test-endpoints/test-endpoints.component';
import { authGuard } from './core/guard/auth.guard';
import { LayoutComponent } from './layouts/layout.component';
import { PlayersComponent } from './pages/players/players.component';
import { ClubComponent } from './pages/club/club.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { PLAYERS_ROUTES } from './pages/players/players.routing';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: AuthComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'test-ep', component: TestEndpointsComponent },
      { path: 'players', component: PlayersComponent, children: PLAYERS_ROUTES },
      { path: 'club', component: ClubComponent },
      { path: 'profile', component: ProfileComponent },
      // Aquí irán más rutas autenticadas en el futuro
    ]
  },
  // { path: '**', pathMatch: 'full', component: AuthComponent },
];
