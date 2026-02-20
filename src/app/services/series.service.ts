import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

export interface Serie {
  id?: number;
  title: string;
  channel: string;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://peticiones.online/api/series';

  getAll(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.baseUrl).pipe(
      catchError((error) => {
        console.error('Error loading series', error);
        return throwError(() => error);
      })
    );
  }

  create(payload: {
    title: string;
    channel: string;
    rating: number;
  }): Observable<any> {
    return this.http.post<any>(this.baseUrl, payload).pipe(
      catchError((error) => {
        console.error('Error creating serie', error);
        return throwError(() => error);
      })
    );
  }
}
