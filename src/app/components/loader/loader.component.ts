import { Component, OnDestroy } from '@angular/core';
import { LoaderService } from '@app/core/services/loader.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
  standalone: false,
})
export class LoaderComponent implements OnDestroy {
  // isLoading$= this.loaderService.isLoading$;
   subscription: Subscription;

  // constructor(private loaderService: LoaderService) {
  //   this.subscription = this.loaderService.isLoading$.subscribe((isLoading) => {
  //     this.isLoading$ = isLoading;
  //   });

  //   console.log(this.isLoading$,'this.isLoading$');
  // }

   // Use the observable directly
   isLoading$: any;
  constructor(private loaderService: LoaderService) {

    this.subscription = this.loaderService.isLoading$.subscribe((isLoading) => {
      this.isLoading$ = isLoading;
    });

  }
  ngOnInit(): void {
    this.isLoading$ = this.loaderService.isLoading$;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
