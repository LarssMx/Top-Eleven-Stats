import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-top-es-card-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-es-card-info.component.html',
  styleUrls: ['./top-es-card-info.component.scss'],
})
export class TopEsCardInfoComponent implements OnInit {
  @Input() titles: any [] = [];
  @Output() triggerFunction: EventEmitter<void> = new EventEmitter<void>();

  constructor() {}

  ngOnInit() {}
}
