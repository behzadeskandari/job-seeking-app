import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import {
  Job,
  SearchJobsQueryDto,
  JobListResponse,
  JobQuestion,
  CreateJob,
} from '../models/job.model';
import { ApiResponse, PaginatedResponse } from '../models/api-response.model';
import { JobFilterParams } from '../models/job.model';
import { JobOfferStatus } from '@enums/jobOfferStatus.enum';
import { JobApplication } from '@models/jobApplication.model';
import { ApiService } from './api.service';
import { JobCategory } from '@app/models/jobCategory.model';
@Injectable()
export class JobService {
  private apiUrl = `${environment.apiUrl}/jobs`;

  constructor(private http: ApiService) { }

  getJobs(params?: JobFilterParams): Observable<JobListResponse> {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        const value = params[key as keyof JobFilterParams];
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach((item: any) => {
              httpParams = httpParams.append(key, item);
            });
          } else {
            httpParams = httpParams.set(key, value.toString());
          }
        }
      });
    }

    return this.http.get<JobListResponse>(this.apiUrl, { params: httpParams });
  }

  GetAllJobs(params?: any): Observable<any> {
    return this.http.get<any>(`Job/GetAllJobs`, { params });
  }
  GetJobById(id: number): Observable<Job> {
    return this.http.get<Job>(`Job/GetJobById/${id}`);
  }
  CreateJob(data: CreateJob): Observable<Job> {
    return this.http.post<Job>(`Job/CreateJob`, data);
  }
  UpdateJob(id: number, data: Job): Observable<Job> {
    return this.http.put<Job>(`Job/UpdateJob/${id}`, data);
  }
  DeleteJob(id: number): Observable<void> {
    return this.http.delete<void>(`Job/DeleteJob/${id}`, id);
  }
  GetRecommendedJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`Job/GetRecommended`);
  }
  GetSavedJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`Job/GetSaved`);
  }

  GetAppliedJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`Job/GetApplied`);
  }
  SearchJobs(term: SearchJobsQueryDto): Observable<Job[]> {
    return this.http.get<Job[]>(`Job/Search`,term);
  }

  SaveJob(jobId: number): Observable<void> {
    return this.http.post<void>(`Job/SaveJob`, { jobId });
  }

  UnsaveJob(jobId: number): Observable<void> {
    return this.http.delete<void>(`Job/UnsaveJob/${jobId}`,jobId);
  }

  GetCategories(): Observable<string[]> {
    return this.http.get<string[]>(`Job/GetCategories`);
  }

  GetJobsByCategory(category: string): Observable<JobCategory[]> {
    return this.http.get<JobCategory[]>(`JobCategories/GetJobCategories/${category}`);
  }
  GetSimilarJobs(jobId: number): Observable<Job[]> {
    return this.http.get<Job[]>(`Job/GetSimilarJobs/${jobId}`);
  }
  ApplyJob(jobId: number, application: JobApplication): Observable<JobApplication> {
    return this.http.post<JobApplication>(`Job/ApplyJob/${jobId}`, application);
  }
}
