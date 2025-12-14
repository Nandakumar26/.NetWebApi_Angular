import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { EmployeeDataComponent } from './employee-data/employee-data.component';
import { appConfig } from './app.config';

export const routes: Routes = [
    {path: 'EmployeeData', component : EmployeeDataComponent},
    {path: 'app', component : AppComponent},
    {path : '**', redirectTo : 'EmployeeData', pathMatch: 'full'}
];
