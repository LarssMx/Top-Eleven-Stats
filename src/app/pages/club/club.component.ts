import { Component, OnInit } from '@angular/core';
import { TopEsCardImageComponent } from '../../shared/components/top-es-card-image/top-es-card-image.component';
import { TopEsCardInfoComponent } from '../../shared/components/top-es-card-info/top-es-card-info.component';

@Component({
  selector: 'app-club',
  standalone: true,
  imports: [TopEsCardImageComponent, TopEsCardInfoComponent],
  templateUrl: './club.component.html',
  styleUrls: ['./club.component.scss']
})
export class ClubComponent implements OnInit {

  public titles = [
    {
      id: 1,
      title: 'Mas goles: ',
      value: 'O. Roman (1139)'
    },
    {
      id: 2,
      title: 'Mas asistencias: ',
      value: 'D. Rice (419)'
    },
    {
      id: 3,
      title: 'Mas goles en un partido: ',
      value: 'O. Roman (8)'
    },
    {
      id: 4,
      title: 'Mas actuaciones: ',
      value: 'O. Roman (766)'
    },
  ]
  
  constructor() { }

  ngOnInit() {
  }

}
