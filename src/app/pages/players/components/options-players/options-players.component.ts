import { Component, OnInit } from '@angular/core';
import { TopEsCardTextComponent } from '../../../../shared/components/top-es-card-text/top-es-card-text.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-options-players',
  standalone: true,
  imports: [TopEsCardTextComponent],
  templateUrl: './options-players.component.html',
  styleUrls: ['./options-players.component.scss']
})
export class OptionsPlayersComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }

  public navToAllPlayers(): void {
    console.log('Navigating to all players');
    this.router.navigate(['/players/all-players']);
  }

}
