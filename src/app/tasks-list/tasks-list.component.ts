import { Component, computed, OnInit, signal } from '@angular/core';
import { Task } from '../types/task.model';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TasksService } from '../services/tasks.service';

@Component({
  selector: 'app-tasks-list',
  imports: [CommonModule ,FormsModule, RouterModule],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.scss'
})
export class TasksListComponent implements OnInit {
  loading = signal(false);
  error = signal<string | null>(null);


  tasks = signal<any>([]);

  filter = signal('');
  filteredTasks = computed(() => {
    const filterValue = this.filter().toLowerCase().trim();
    if (!filterValue.length) {
      return this.tasks();
    }
    return this.tasks().filter((task: Task) => (task.title.toLowerCase().includes(filterValue) || task.description.toLowerCase().includes(filterValue)) );
  });

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.loading.set(true);
    this.tasksService.getTasks().subscribe({
      next: (data) => {
        this.tasks.set(data);
        this.error.set(null);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message ? err.message : 'Failed to load tasks');
        console.error('Error fetching tasks:', err);
        this.loading.set(false);
      }
    });
  }
}
