import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  BASEURL = `https://dummyjson.com`;
  AUTHURL = this.BASEURL + '/auth';
  LOGINURL = this.BASEURL + this.AUTHURL + '/login'; /**login user and get token */
  /**get current auth user : AUTHURL + '/me'  */
  /**Refresh auth session : AUTHURL + '/refresh'  */
  
  constructor(private http: HttpClient) { }
  
  login(payload: { userName: string, password: string }):Observable<any> {
    return this.http.post(this.LOGINURL, payload);
  }

  getExistingUser() {
    return this.http.get(this.AUTHURL + '/me');
  }

  refreshSession() {
    return this.http.get(this.AUTHURL+'/refresh')
  }

}
