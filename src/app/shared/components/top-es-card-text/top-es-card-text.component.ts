import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-top-es-card-text',
  standalone: true,
  imports: [],
  templateUrl: './top-es-card-text.component.html',
  styleUrl: './top-es-card-text.component.scss'
})
export class TopEsCardTextComponent implements OnInit {

  @Input() title: string = '';
  @Output() triggerFunction: EventEmitter<void> = new EventEmitter<void>();
  
  constructor() { }

  ngOnInit() {
  }

}
