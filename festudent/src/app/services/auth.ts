// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { environment } from 'src/environments/environment';

// @Injectable({
//   providedIn: 'root',
// })
// export class Auth {

//   constructor(private http: HttpClient){}

//   BASE=environment.baseUrl;

//   register(data:any){
//     return this.http.post(this.BASE +  environment.signUpUrl, data);
//   }
//   login(data:any){
//     return this.http.post(this.BASE +  environment.signInUrl, data);
//   }

//   saveToken(tokens:string){
//     localStorage.setItem("token",tokens);
//   }

//   getToken(){
//     return localStorage.getItem('token');
//   }

//   logout(){
//     localStorage.removeItem('token');
//   }
  
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class Auth {
  
  constructor(private http:HttpClient){}
  Base=environment.baseUrl;
  register(data:any){
    return this.http.post(this.Base + environment.signUpUrl,data);
  }
  login(data:any){
    return this.http.post(this.Base + environment.signInUrl,data)
  }
  saveToken(tokens:string){
    localStorage.setItem("token",tokens);
  }
  getToken(){
    return localStorage.getItem('token');
  }
  logout(){
    localStorage.removeItem("token");
  }
  
}