import { NgModule } from '@angular/core';
import { GlobalSharedModule } from '../../globalShared/globalShared.module';
import { MaterialInwardComponent } from './material-inward/material-inward.component';
import { BatchComponent } from './batch/batch.component';
import { InwardRoutingModule } from './inward-routing.module';

@NgModule({
  declarations: [
    MaterialInwardComponent,
    BatchComponent
  ],
  imports: [
    GlobalSharedModule,
    InwardRoutingModule
  ],
})
export class InwardModule { }
