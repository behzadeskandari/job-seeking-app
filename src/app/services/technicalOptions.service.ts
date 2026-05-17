import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { ApiService } from './api.service';

@Injectable()
export class TechnicalOptionsService {
  private apiUrl = environment.apiUrl;

  constructor(private _apiService: ApiService) { }

  GetTechnicalOptions(): Observable<any> {
    return this._apiService.get('technicalOptions/GetTechnicalOptionsTechnical');
  }

  GetById(id: number): Observable<any> {
    return this._apiService.get('technicalOptions/GetById', id);
  }

  CreateTechnicalOption(data: any): Observable<any> {
    return this._apiService.post('technicalOptions/Create', data);
  }
  UpdateTechnicalOption(id: number, data: any): Observable<any> {
    return this._apiService.put(`technicalOptions/Update/${id}`, id);
  }
  DeleteTechnicalOption(id:any){
    return this._apiService.delete(`technicalOptions/Delete/${id}`, id);
  }

}

