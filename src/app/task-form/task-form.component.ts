import { Component, signal } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { TasksService } from '../services/tasks.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Observable, map } from 'rxjs';
import { TaskStatus } from '../types/task.model';

export const asyncForbiddenTitleValidator = (checkFunction: (title: string) => Observable<boolean>) => {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    return checkFunction(control.value).pipe(
      map(isForbidden => isForbidden ? { forbiddenTitle: { value: control.value } } : null)
    );
  };
}

export const listValidator = (options: string[]): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    return options.includes(control.value) ? null : { invalidOption: { value: control.value } };
  };
}

@Component({
  selector: 'app-task-form',
  imports: [CommonModule ,ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {
  taskForm;
  submitted = signal(false);


  constructor(
    private fb: NonNullableFormBuilder,
    private tasksService: TasksService,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: this.fb.control('', {
        validators: [Validators.required, Validators.minLength(3)],
        asyncValidators: [asyncForbiddenTitleValidator(this.tasksService.isTitleForbidden)],
      }),
      description: this.fb.control(''),
      status: this.fb.control(TaskStatus.Pending, {
        validators: [Validators.required, listValidator(Object.values(TaskStatus))]
      })
    });
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      this.submitted.set(true);
      this.tasksService.createTask(this.taskForm.value).subscribe({
        next: () => this.router.navigate(['/tasks']),
        error: (err) => {
          this.submitted.set(false);
          console.error('Error creating task', err);
        }
      });
    } else {
      console.log('Form is invalid');
    }
  }

  onCancel(): void {
    this.router.navigate(['/tasks']);
  }
}
