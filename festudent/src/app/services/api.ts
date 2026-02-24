import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',

  
})
export class Api {
  private Base=environment.baseUrl;
  constructor(private http:HttpClient){}
  headers(){
    return{
      headers: new HttpHeaders({
        Authorization: 'Bearer '+localStorage.getItem('token') 
      })
    }
  }
  getprofile() {
  return this.http.get(
    this.Base + environment.profileurl,
    this.headers()
  );
}
uploaddocuments(file:File,title:string){
  const formData= new FormData();
  formData.append('title',title);
  formData.append('file',file);

  return this.http.post(this.Base + environment.documentsurl,
    formData,
    {
      headers:{
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      }
    })
}

getDocuments() {
return this.http.get(
  this.Base + environment.documentsurl,
  {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('token')
    }
  }
);
}


}