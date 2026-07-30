import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { IRegisterRequest } from "../interfaces/register-request";
import { ILoginRequest } from "../interfaces/login-request";
import { IAuthResponse } from "../interfaces/auth-response";
import { IUsuario } from "../interfaces/usuario";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private endPoint: string = environment.endPoint;
  private apiUrl: string = this.endPoint + "Auth/";

  constructor(private http: HttpClient) {}

  register(request: IRegisterRequest): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${this.apiUrl}register`, request);
  }

  login(request: ILoginRequest): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${this.apiUrl}login`, request);
  }

  me(): Observable<IUsuario> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`
    });
    return this.http.get<IUsuario>(`${this.apiUrl}me`, { headers });
  }

  logout(): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`
    });
    return this.http.post(`${this.apiUrl}Logout`, {}, { headers });
  }

  guardarToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  eliminarToken(): void {
    localStorage.removeItem('token');
  }

  estaLogueado(): boolean {
    return !!this.getToken();
  }
}
