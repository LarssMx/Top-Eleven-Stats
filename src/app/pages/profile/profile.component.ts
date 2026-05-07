import { Component, OnInit } from '@angular/core';
import { TopEsCardTextComponent } from '../../shared/components/top-es-card-text/top-es-card-text.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [TopEsCardTextComponent],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
