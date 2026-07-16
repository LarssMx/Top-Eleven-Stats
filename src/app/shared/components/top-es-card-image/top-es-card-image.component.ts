import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-top-es-card-image',
  standalone: true,
  imports: [],
  templateUrl: './top-es-card-image.component.html',
  styleUrls: ['./top-es-card-image.component.scss'],
})
export class TopEsCardImageComponent implements OnInit {
  @Input() title: string = '';
  @Input() urlImg: string = '';
  @Output() triggerFunction: EventEmitter<void> = new EventEmitter<void>();

  constructor() {}

  ngOnInit() {}
}
