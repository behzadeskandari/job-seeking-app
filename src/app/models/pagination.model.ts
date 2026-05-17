import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Pagination {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
}

export class PaginatedResult<T> {
  items: T[];
  pagination: Pagination;

  constructor(items: T[], pagination: Pagination) {
    this.items = items;
    this.pagination = pagination;
  }
}

export interface PaginationParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  [key: string]: any; // For additional filter parameters
}

export function getPaginationHeaders(params: PaginationParams): HttpParams {
  let httpParams = new HttpParams();

  if (params) {
    Object.keys(params).forEach(key => {
      const value = params[key];
      if (value !== null && value !== undefined && value !== '') {
        if (Array.isArray(value)) {
          value.forEach(item => {
            httpParams = httpParams.append(key, item);
          });
        } else {
          httpParams = httpParams.set(key, value.toString());
        }
      }
    });
  }

  return httpParams;
}

export function getPaginatedResult<T>(url: string, params: HttpParams, http: HttpClient): Observable<PaginatedResult<T>> {
  const paginatedResult: PaginatedResult<T> = new PaginatedResult<T>([], {
    currentPage: 0,
    itemsPerPage: 0,
    totalItems: 0,
    totalPages: 0
  });

  return http.get<T[]>(url, {
    observe: 'response',
    params
  }).pipe(
    map(response => {
      if (response.body) {
        paginatedResult.items = response.body;
      }
      const pagination = response.headers.get('Pagination');
      if (pagination) {
        paginatedResult.pagination = JSON.parse(pagination);
      }
      return paginatedResult;
    })
  );
}
