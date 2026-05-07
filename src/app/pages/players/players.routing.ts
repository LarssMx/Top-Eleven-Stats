import { Routes, RouterModule } from '@angular/router';
import { AllPlayersComponent } from './components/all-players/all-players.component';
import { OptionsPlayersComponent } from './components/options-players/options-players.component';

// const routes: Routes = [
//   {  },
// ];

// export const PlayersRoutes = RouterModule.forChild(routes);


export const PLAYERS_ROUTES: Routes = [
  { path: 'options-players', component: OptionsPlayersComponent },
  { path: 'all-players', component: AllPlayersComponent },
];
