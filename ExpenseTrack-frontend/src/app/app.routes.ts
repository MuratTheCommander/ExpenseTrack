import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ExpensesComponent } from './expenses/expenses.component';
import { AnalyticsComponent } from './analytics/analytics.component';
import { AddExpenseComponent } from './add-expense/add-expense.component';

export const routes: Routes = [

    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'expenses',
        component: ExpensesComponent
    },
    {
        path: 'analytics',
        component: AnalyticsComponent
    },
    {
        path: 'add-expense',
        component: AddExpenseComponent
    }, {
        path: 'add-expense/:id',
        component: AddExpenseComponent
    }


];
