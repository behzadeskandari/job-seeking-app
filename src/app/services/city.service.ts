import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { Candidate } from '@models/candidate.model';
import { PaginatedResult } from '@models/pagination.model';
import { ApiService } from './api.service';

@Injectable()
export class CityService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private _apiService: ApiService) {}


  GetAllCities(): Observable<any> {
    return this._apiService.get(`cities/GetAllCities`);
  }

  CreateCity(data: any): Observable<any> {
    return this._apiService.post(`cities/Create`, data);
  }
  GetCityById(id: number): Observable<any> {
    return this._apiService.get(`cities/GetCityById/${id}`);
  }
  GetCities(provinceId : number){
    return this._apiService.get(`cities/GetCities/${provinceId}`);
  }
  UpdateCity(id: number, data: any): Observable<any> {
    return this._apiService.put(`cities/Update`, data);
  }

  DeleteCity(id: number): Observable<any> {
    return this._apiService.delete(`cities/Delete`, id);
  }
}
