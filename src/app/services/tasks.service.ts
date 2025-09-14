import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Task } from '../types/task.model';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
  private apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl).pipe(
      delay(1000)
    );
  }

  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`).pipe(
      delay(500)
    );
  }

  createTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task).pipe(
      delay(1000)
    );
  }

  isTitleForbidden(title: string): Observable<boolean> {
    const forbiddenTitles = ['test'];
    const isForbidden = forbiddenTitles.includes(title.toLowerCase());
    return of(isForbidden).pipe(
      delay(1000)
    );
  }
}
