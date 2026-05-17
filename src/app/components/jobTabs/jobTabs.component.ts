import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';
import { CompanySize } from '@app/enums/companySize.enum';
import { Job } from '@app/models/job.model';


@Component({
  selector: 'app-job-tabs',
  templateUrl: './jobTabs.component.html',
  styleUrls: ['./jobTabs.component.scss'],
  standalone:false,
})
export class JobTabsComponent implements OnInit {
  activeTabIndex: number = 0;
  isLoading: boolean = true;
  jobs: Job[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  setActiveTab(index: number): void {
    this.activeTabIndex = index;
    this.isLoading = true;
    this.loadJobs();
  }

  loadJobs(): void {
    let endpoint = '';
    switch (this.activeTabIndex) {
      case 0: // Recommended
        endpoint = 'http://localhost:5029/api/Job/recommended';
        break;
      case 1: // Nearby
        endpoint = 'http://localhost:5029/api/Job';
        break;
      case 2: // Recent
        endpoint = 'http://localhost:5029/api/Job/search?query=angular';
        break;
    }

    this.http
      .get<Job[]>(endpoint)
      .pipe(
        delay(900), // Simulate network delay
        catchError(() => of([]))
      )
      .subscribe((data) => {
        this.jobs = data;
        this.isLoading = false;
      });
  }

}
