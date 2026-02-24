import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonList, IonItem, IonLabel, IonInput } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { Api } from 'src/app/services/api';
import { environment } from 'src/environments/environment';


@Component({
  selector: 'app-upload-documents',
  templateUrl: './upload-documents.page.html',
  styleUrls: ['./upload-documents.page.scss'],
  standalone: true,
  imports: [IonContent,IonButtons, IonButton,IonCardContent,IonInput, IonCardHeader,IonCardTitle,IonCard, IonBackButton, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class UploadDocumentsPage implements OnInit {
  BASE = environment.baseUrl;
  title ='';
  selectedfile!: File;
  docs: any[] = [];


  constructor(private api:Api, private router:Router) { }

  ngOnInit() {
  this.loadDocuments();
  }

  selectfile(event:any){
    this.selectedfile= event.target.files[0];

  }

  uploadDoc(fileInput?:HTMLInputElement){
    if(!this.selectedfile){
      alert("select file");
      return;
    }
    if(!this.title || this.title.trim()===''){
      this.title = this.selectedfile.name;
    }
    
    this.api.uploaddocuments(this.selectedfile,this.title).subscribe({
     next:() =>{
      console.log("executed");
      alert("uploaded");
      this.title='';
      this.selectedfile= undefined as any;

      if(fileInput){
        fileInput.value ='';
      }
      this.loadDocuments();

      

     }, 
     error:(err:any) =>{
      console.error(err);
      alert("upload failed")
     }
    });

  }

  loadDocuments() {
    this.api.getDocuments().subscribe({
      next: (res: any) => {
        this.docs = res;
      },
      error: (err) => console.error(err)
    });
  }

  openDoc(doc: any) {
  console.log(" Clicked doc:", doc);

  let url = doc.file;

  if (!url.startsWith('http')) {
    url = this.BASE + url;
  }

  console.log("Opening URL:", url);

  const win = window.open(url, '_blank');

  if (!win) {
    console.error("Popup blocked by browser");
    alert("Popup blocked. Allow popups for this site.");
  }
}

}