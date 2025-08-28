import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CustomerComponent } from './customer/customer.component';
import { ProductComponent } from './product/product.component';

export const routes: Routes = [
	{ path: '', component: Login },
	{ path: 'signup', component: Signup },
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'customer', component: CustomerComponent },
	{ path: 'product', component: ProductComponent },
];
