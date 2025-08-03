import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentService, Student } from '../student.service';

@Component({
  standalone: true,
  selector: 'app-edit-student',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-student.component.html',
  styleUrls: ['./edit-student.component.css']
})
export class EditStudentComponent implements OnInit {
  student: Student = {
    name: '', email: '', course: '',
    _id: undefined
  };
  id: string = '';

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.studentService.getStudent(this.id).subscribe(data => {
      this.student = data;
    });
  }

  updateStudent() {
    this.studentService.updateStudent(this.id, this.student).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
