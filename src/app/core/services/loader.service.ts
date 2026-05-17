import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private isLoadingSubject = new BehaviorSubject(false);
  public isLoading$ = this.isLoadingSubject.asObservable();

  public async showLoader(): Promise<void> {
    this.isLoadingSubject.next(true);
  }

  public async hideLoader(): Promise<void> {
    timer(1000).subscribe(() => {
      this.isLoadingSubject.next(false);
    });
  }

    public async hideLoaderSecond(): Promise<void> {
    timer(500).subscribe(() => {
      this.isLoadingSubject.next(false);
    });
  }
}
