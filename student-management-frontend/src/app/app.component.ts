import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterModule],
  template: `
    <h1>Student Management System</h1>
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/add">Add Student</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
