import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Task } from '../task-store/task-store';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private http = inject(HttpClient);
  private taskUrl = 'http://localhost:8080/tasks';


  findAll(): Observable<Task[]> {
    return this.http.get<Task[]>(this.taskUrl);
  }

  save(task: Task) {
    return this.http.post<Task>(this.taskUrl, task);
  }

  update(task: Task) {
    console.log("Task ID being updated: " + task.id)
    return this.http.put<Task>(`${this.taskUrl}/${task.id}`, task);
  }

  delete(id: number) {
    return this.http.delete(`${this.taskUrl}/${id}`);
  }
}
