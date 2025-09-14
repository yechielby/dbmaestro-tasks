import { Component, Inject, OnInit, signal } from '@angular/core';
import { Task } from '../../types/task.model';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { TasksService } from '../../services/tasks.service';

@Component({
  selector: 'app-task-details',
  imports: [CommonModule,RouterModule],
  templateUrl: './task-details.component.html',
  styleUrl: './task-details.component.scss'
})
export class TaskDetailsComponent implements OnInit {
  task = signal<Task | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly tasksService: TasksService
  ) {}

  ngOnInit(): void {
    const taskId = Number(this.route.snapshot.paramMap.get('id'));
    if (taskId) {
      this.loading.set(true);
      this.tasksService.getTask(taskId).subscribe({
        next: (task: Task) => {
          this.task.set(task);
          this.error.set(null);
          this.loading.set(false);
        },
        error: (err: any) => {
          this.error.set(err?.message ? err.message : 'Failed to load tasks');
          console.error('Error fetching tasks:', err);
          this.loading.set(false);
        }
      });
    } else {
      this.error.set('Invalid task ID');
    }
  }
}
