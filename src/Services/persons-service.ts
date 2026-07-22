import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonsService {
  constructor(private httpClient: HttpClient) {}

  public GetAllPersons(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });

    return this.httpClient.get<any>('https://localhost:5125/WeatherForecast/getallpersons', {
      headers,
    });
  }
}
