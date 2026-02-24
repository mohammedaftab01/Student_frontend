import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  constructor(private http: HttpClient){}

  BASE=environment.baseUrl;

  register(data:any){
    return this.http.post(this.BASE+environment.signUpUrl, data);
  }
  
}
