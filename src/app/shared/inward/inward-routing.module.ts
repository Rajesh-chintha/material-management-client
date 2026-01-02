import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MaterialInwardComponent } from './material-inward/material-inward.component';
import { BatchComponent } from './batch/batch.component';

const routes: Routes = [
  {
    path: '',
    children: [
      { path: 'material', component: MaterialInwardComponent },
      { path: 'batch', component: BatchComponent },
      { path: '', redirectTo: 'material', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InwardRoutingModule { }
