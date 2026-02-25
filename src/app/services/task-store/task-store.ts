import { Injectable, signal, computed, inject } from '@angular/core';
import { TaskService } from '../task-service/task-service';

export interface Task {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskStore {
  private service = inject(TaskService);

  readonly tasks = signal<Task[]>([]); // inicializa um array de Tasks vazio
  readonly editingId = signal<number | null>(null);

  readonly taskBeingEdited = computed(() => {
    const id = this.editingId();
    return id == null ? null : (this.tasks().find((t) => t.id === id) ?? null);
  });

  loadAll() {
    this.service
      .findAll()
      .subscribe((tasks) => this.tasks.set(tasks));
  }

  add(task: Task) {
    this.service.save(task).subscribe((created) => this.tasks.update((ts) => [...ts, created]));
  }

  update(task: Task) {
    this.service.update(task).subscribe((saved) => {
        this.tasks.update((ts) =>
          ts.map((t) => (t.id === saved.id ? saved : t)));
    });
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => {
        this.tasks.update((ts) => ts.filter((t) => t.id !== id));
        if (this.editingId() === id) this.stopEdit();
    });
  }

  startEdit(id: number | null) {
    console.log(id);
    this.editingId.set(id);
  }
  stopEdit() {
    this.editingId.set(null);
  }
}
