import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './shared/components/auth/auth.component';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { FormComponent } from './shared/components/form/form.component';
import { AuthGuard } from './shared/gaurds/auth.guard';
import { FilterComponent } from './shared/components/filter/filter.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'add-income/expense',
    component: FormComponent,
    canActivate: [AuthGuard]
  },
   {
    path: 'statement',
    component: FilterComponent,
    canActivate: [AuthGuard]
  },
  {
    path: ':id',
    component: FormComponent,
    canActivate: [AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
