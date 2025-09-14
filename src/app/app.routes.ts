import { Routes } from '@angular/router';
import { TasksListComponent } from './tasks-list/tasks-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: 'tasks', loadComponent: () => import('./tasks-list/tasks-list.component').then(m => m.TasksListComponent) },
  { path: 'tasks/new', loadComponent: () => import('./task-form/task-form.component').then(m => m.TaskFormComponent) },
  { path: 'tasks/:id', loadComponent: () => import('./tasks-list/task-details/task-details.component').then(m => m.TaskDetailsComponent) },

  { path: '**', redirectTo: '/tasks' }
];
