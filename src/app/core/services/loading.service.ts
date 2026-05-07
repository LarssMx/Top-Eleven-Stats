import { Injectable, ComponentRef, ViewContainerRef } from '@angular/core';
import { LoadingComponent } from '../../shared/components/loading/loading.component';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private loadingComponentRef: ComponentRef<LoadingComponent> | null = null;
  private viewContainerRef: ViewContainerRef | null = null;

  constructor() {}

  public setViewContainerRef(vcr: ViewContainerRef): void {
    this.viewContainerRef = vcr;
  }

  public show(): void {
    if (!this.viewContainerRef) {
      console.warn('LoadingService: ViewContainerRef no inicializado');
      return;
    }

    if (this.loadingComponentRef) {
      return; // Ya existe un componente de loading
    }

    // createComponent ya adjunta la vista automáticamente
    this.loadingComponentRef = this.viewContainerRef.createComponent(LoadingComponent);
  }

  public hide(): void {
    if (this.loadingComponentRef) {
      this.loadingComponentRef.destroy();
      this.loadingComponentRef = null;
    }
  }

  public isLoading(): boolean {
    return this.loadingComponentRef !== null;
  }
}
