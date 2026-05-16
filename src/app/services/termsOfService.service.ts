import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable()
export class TermsOfServiceService {

  constructor(private _apiService: ApiService) {}

  GetAllTermsOfServices(): Observable<any> {
    return this._apiService.get('termsOfService/GetAllTermsOfServices');
  }
  GetTermsOfServiceById(id: number): Observable<any> {
    return this._apiService.get('termsOfService/GetTermsOfServiceById', id);
  }



}
