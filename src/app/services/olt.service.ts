import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OltService {

  env = environment

  constructor(private http: HttpClient) { }

  getAuthToken(): string | null {
    return localStorage.getItem('token'); // Recupera el token desde localStorage
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      "Content-Type": "application/json",
      'Authorization': `Bearer ${this.getAuthToken()}`
    });
  }

  headers: HttpHeaders = new HttpHeaders({
    "Content-Type": "application/json",
  });


  getOntPortFind(): Observable<any> {
    const url = this.env.rootUrl + 'api/management/getOntPort'
    return this.http.get<any>(url, { headers: this.getHeaders() })
  }

  getOntdetail(): Observable<any> {
    const url = this.env.rootUrl + 'api/management/getCpuStatusSnmpnew'
    return this.http.get<any>(url, { headers: this.getHeaders() })
  }

  getOntStatusAll(): Observable<any> {
    const url = this.env.rootUrl + 'api/management/getOntStatusAll'
    return this.http.get<any>(url, { headers: this.getHeaders() })
  }
}
