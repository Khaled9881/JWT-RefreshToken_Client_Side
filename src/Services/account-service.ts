import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RegitserDto } from '../models/regitser-dto';
import { SigninDto } from '../models/signin-dto';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  /**
   *
   */
  BaseUrl = 'https://localhost:5125/api/User/';

  constructor(private httpClient: HttpClient) {}

  public Register(user: RegitserDto): Observable<any> {
    return this.httpClient.post<RegitserDto>(`${this.BaseUrl}Regitser`, user);
  }

  // public SignIN(user: SigninDto): Observable<any> {
  //   return this.httpClient.post<SigninDto>(`${this.BaseUrl}signin`, user, {
  //     withCredentials: true,
  //   });
  // }

  SignIN(credentials: any): Observable<any> {
    return this.httpClient.post<any>(`${this.BaseUrl}signin`, credentials, {
      withCredentials: true,
    });
  }

  public Refresh(): Observable<string> {
    return this.httpClient.post<any>(`${this.BaseUrl}refresh`, null, { withCredentials: true });
  }
}
