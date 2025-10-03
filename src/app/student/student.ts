import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Student {
  firstName: string;
  lastName: string;
  middleName?: string;
  rollNumber: string;
  className: string;
  age: number;
  dob: string;
  gender: string;
  isEditing?: boolean;
}

@Component({
  selector: 'app-student',
  standalone: true,          
  imports: [CommonModule, FormsModule], 
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class StudentComponent {
  students: Student[] = [];

  newStudent: Student = {
    firstName: '',
    lastName: '',
    middleName: '',
    rollNumber: '',
    className: '',
    age: 0,
    dob: '',
    gender: ''
  };


  addStudent() {
    console.log('Adding student:', this.newStudent); 
    this.students.push({ ...this.newStudent });
    this.newStudent = {   
      firstName: '',
      lastName: '',
      middleName: '',
      rollNumber: '',
      className: '',
      age: 0,
      dob: '',
      gender: ''
    };
    console.log('Current student list:', this.students); 
  }

  editStudent(student: Student) {
    student.isEditing = true;
  }

  saveStudent(student: Student) {
    student.isEditing = false;
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }
}
