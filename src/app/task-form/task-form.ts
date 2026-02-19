import { Component, inject, OnChanges, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Task, TaskStore } from '../services/task-store';



@Component({
  selector: 'app-task-form',
  imports: [FormsModule, UpperCasePipe],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnChanges {
  @Input() title!: string;
  @Input() taskIndex!: number | null; // index ou modo de edição

  private store = inject(TaskStore);

  formModel = {
    name: '',
    description: '',
  };

  get isEditing(): boolean {
    return this.taskIndex !== null && this.taskIndex >= 0;
  }

  ngOnChanges(_: SimpleChanges): void {
    if (this.isEditing) {
      const idx = this.taskIndex!;
      const tasks = this.store.tasks(); // signal snapshot
      const taskToEdit = tasks[idx];
      if (taskToEdit){
        this.formModel.name = taskToEdit.name;
        this.formModel.description = taskToEdit.description;
      }
    } else {
      this.formModel = {name: '', description: ''};
    }
  }

  onSubmit(form: any) {
    this.store.add({
      name: this.formModel.name,
      description: this.formModel.description,
      isCompleted: false,
    } as Task);
    this.resetLocalForm(form);
  }

  onEdit(form: any) {
    const idx = this.taskIndex!;
    this.store.update(idx, {
      name: this.formModel.name,
      description: this.formModel.description,
    });
    this.store.stopEdit();
    this.resetLocalForm(form);
  }

  onCancel() {
    this.store.stopEdit();
  }

  private resetLocalForm(form: any) {
    form.resetForm();
    this.formModel = { name: '', description: '' };
  }
}
