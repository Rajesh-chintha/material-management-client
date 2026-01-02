import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './services/api.service';
import { GlobalSharedModule } from './globalShared/globalShared.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    GlobalSharedModule
  ],
  
  providers:[
    ApiService,
  ]
})
export class AppModule { }
