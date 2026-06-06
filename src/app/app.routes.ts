import { Routes } from '@angular/router';
import { TemplateForm } from './template-form/template-form';
import { DataForm } from './data-form/data-form';

export const routes: Routes = [
    {path: 'templateForm', component: TemplateForm },
    {path: 'dataForm', component: DataForm },
    {path: '', pathMatch: 'full', redirectTo: 'templateForm' },
];
