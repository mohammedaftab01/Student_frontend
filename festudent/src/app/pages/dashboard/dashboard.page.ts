import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonButton,  IonSpinner, IonCard, IonCardContent, IonCardHeader } from '@ionic/angular/standalone';
import { Api } from 'src/app/services/api'; 
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonButton , IonSpinner, IonCard, IonCardContent, IonCardHeader,  CommonModule, FormsModule]
})
export class DashboardPage implements OnInit {
  profile : any;
  loading: boolean = true;
  selectedFile: File | null = null;
  uploading: boolean = false

  constructor(public api: Api, public router: Router) { }

  ngOnInit() {
    this.loadprofile();
  }

  loadprofile(){
    this.api.getprofile().subscribe({
      next: (res: any)=>{
        this.profile = res[0];this.loading=false;
      },
      error:(err:any)=>{
        this.router.navigate(['/login']);
      }
    });
  }
  
  upload(){
    this.router.navigateByUrl('upload-documents')
  }

}