import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { StudentService,Student } from '../student.service'; 

@Component({
  standalone: true,
  selector: 'app-add-student',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  student: Student = {
    name: '',
    email: '',
    course: '',
    _id: undefined
  };

  constructor(private studentService: StudentService, private router: Router) {}

  addStudent() 
  {
    // Validate before saving
    if (!this.student.name || !this.student.email || !this.student.course) {
      alert("All fields are required");
      return;
    }

    this.studentService.addStudent(this.student).subscribe({
      next: () => {
        alert("Student added successfully!");
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error saving student:', err);
        alert("Failed to save student.");
      }
    });
    console.log("Submitting student:", this.student);

  }
}
