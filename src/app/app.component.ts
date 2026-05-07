import { Component, ViewContainerRef, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
  title = 'Proyecto-Top-Eleven';

  constructor(
    private loadingService: LoadingService,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngAfterViewInit(): void {
    // Proporcionar el ViewContainerRef al servicio de loading
    this.loadingService.setViewContainerRef(this.viewContainerRef);
  }
}
