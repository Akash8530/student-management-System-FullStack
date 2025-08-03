import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { StudentService, Student } from '../student.service'; 

@Component({
  standalone: true,
  selector: 'app-student-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './list-students.component.html',
  styleUrls: ['./list-students.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit() {
    this.studentService.getStudents().subscribe(data => {
      this.students = data;
    });
  }

  deleteStudent(id: string) {
    this.studentService.deleteStudent(id).subscribe(() => {
      this.students = this.students.filter(s => s.id !== id);
    });
  }
}
