import { RegisterComponent } from './components/register/register.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { LoginComponent } from './components/login/login.component';
import { OrderListComponent } from './components/order-list/order-list.component';
import { OrderFormComponent } from './components/order-form/order-form.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [

      // Products
      {
        path: 'products',
        children: [
          { path: '', component: ProductListComponent },
          { path: 'add', component: ProductFormComponent },
          { path: 'edit/:id', component: ProductFormComponent }
        ]
      },

      // Orders
      {
        path: 'orders',
        children: [
          { path: '', component: OrderListComponent },
          { path: 'add', component: OrderFormComponent },
          { path: 'edit/:id', component: OrderFormComponent }
        ]
      },

      //Default
      { path: '', redirectTo: 'products', pathMatch: 'full' },
    ]
  },

  // Auth pages outside dashboard layout
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: '**', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
