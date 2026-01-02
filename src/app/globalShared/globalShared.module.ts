import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { ApiService } from '../services/api.service';
import { DropdownComponent } from './dropdown/dropdown.component';
import { TextboxComponent } from './textbox/textbox.component';
import { AppGridComponent } from './app-grid/app-grid.component';

@NgModule({
  declarations: [
    AppGridComponent
  ],
  
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    DropdownComponent,
    TextboxComponent,
  ],

  exports: [
    DropdownComponent,
    TextboxComponent,
    AppGridComponent,
    FormsModule,
  ],
  providers:[
    ApiService,
  ]
})
export class GlobalSharedModule { }
