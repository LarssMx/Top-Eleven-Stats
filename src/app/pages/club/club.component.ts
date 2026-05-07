import { Component, OnInit } from '@angular/core';
import { TopEsCardTextComponent } from '../../shared/components/top-es-card-text/top-es-card-text.component';
import { TopEsCardImageComponent } from '../../shared/components/top-es-card-image/top-es-card-image.component';
import { TopEsCardInfoComponent } from '../../shared/components/top-es-card-info/top-es-card-info.component';

@Component({
  selector: 'app-club',
  standalone: true,
  imports: [TopEsCardTextComponent, TopEsCardImageComponent, TopEsCardInfoComponent],
  templateUrl: './club.component.html',
  styleUrls: ['./club.component.scss']
})
export class ClubComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
