import { Routes } from '@angular/router';
import { FirstcomponentComponent } from './firstcomponent/firstcomponent.component';
import { HomeComponent } from './home/home.component';
// import { InwardModule } from './shared/inward/inward.module';

export const routes: Routes = [
    {path:'', pathMatch:'full', redirectTo:'home'},
    {path:'home', component:HomeComponent},
    {path:'first', component: FirstcomponentComponent},
    {path:'inward', loadChildren: () => import('./shared/inward/inward.module').then(m => m.InwardModule)},

];
