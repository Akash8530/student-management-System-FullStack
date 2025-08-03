import { Routes } from '@angular/router';
import { StudentListComponent } from './list-students/list-students.component';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./list-students/list-students.component').then(m => m.StudentListComponent) },
  { path: 'add', loadComponent: () => import('./add-student/add-student.component').then(m => m.AddStudentComponent) },
  { path: 'edit/:id', loadComponent: () => import('./edit-student/edit-student.component').then(m => m.EditStudentComponent) }
];
