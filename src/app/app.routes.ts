import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';
import { Dashboard } from './dashboard/dashboard';
import { CustomerOnboarding } from './customer-onboarding/customer-onboarding';

export const routes: Routes = [
    {path: "", component: Homepage},
    {path: "dashboard", component: Dashboard},
    {path: "dashboard/customer-onboarding", component: CustomerOnboarding}
];
