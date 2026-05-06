import { Routes } from '@angular/router';
import { StockList } from './stock-list/stock-list';
import { Login } from './login/login';
import { Register } from './register/register';
import { StockDetails } from './stock-details/stock-details';

export const routes: Routes = [
    { path: '', component: StockList },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'stock/:code', component: StockDetails }
];