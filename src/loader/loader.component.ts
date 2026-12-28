import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoaderService } from '../loader.service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-loader',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  public readonly loaderService = inject(LoaderService);
  isLoading$: Observable<boolean> = this.loaderService.isLoading$;

  constructor() {
    this.loaderService.showLoader();
    setTimeout(() => {
      this.loaderService.hideLoader();
    }, 1000);
  }
}
