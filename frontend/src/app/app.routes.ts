import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';
import { EditModal } from './components/edit-modal/edit-modal';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },

  // lista
  { path: 'tasks', component: TaskList },

  // criar
  { path: 'tasks/create', component: TaskForm },

  // editar
  { path: 'tasks/edit/:id', component: EditModal },

  // fallback
  { path: '**', redirectTo: 'tasks' },
];
