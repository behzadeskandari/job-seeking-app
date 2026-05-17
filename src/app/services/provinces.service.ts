import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { ApiService } from './api.service';

@Injectable()
export class ProvincesService {
  private apiUrl = environment.apiUrl;

  constructor(private _apiService: ApiService) { }

  GetAllProvinces(): Observable<any> {
    return this._apiService.get('Provinces/GetAllProvinces');
  }

  GetProvinceById(id: number): Observable<any> {
    return this._apiService.get(`Provinces/GetProvinceById/${id}`);
  }

  CreateProvince(data: any): Observable<any> {
    return this._apiService.post('Provinces/Create', data);
  }

  UpdateProvince(id: number, data: any): Observable<any> {
    return this._apiService.put('Provinces/Update', data);
  }
  DeleteProvince(id: number): Observable<any> {
    return this._apiService.delete('Provinces/Delete', id);
  }
}
