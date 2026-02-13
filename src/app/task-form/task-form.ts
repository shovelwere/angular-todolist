import { Component, EventEmitter, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
import { Task } from '../models/task';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule, UpperCasePipe],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnChanges{

 @Input()
  title!: string;

  @Input()
  tasks!: Array<Task>;

  @Input()
  editMode!: boolean;

  @Input()
  taskIndex!: number;

  @Output() stopEditing = new EventEmitter<void>();

  formModel = {
    name: '',
    description: ''
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (this.editMode && this.tasks[this.taskIndex]) {
      const taskToEdit = this.tasks[this.taskIndex];
      this.formModel.name = taskToEdit.name;
      this.formModel.description = taskToEdit.description;
    } else {
      this.formModel.name = '';
      this.formModel.description = '';
    }
  }


  onSubmit(form: any) {
    this.tasks.push({
      name: this.formModel.name,
      description: this.formModel.description,
      isCompleted: false
    });
    this.resetLocalForm(form);
  }

  onEdit(index: number, form: any) {
    console.log(this.editMode);
    this.tasks[index] = {
      ...this.tasks[index],
      name: this.formModel.name,
      description: this.formModel.description
    };
    this.resetLocalForm(form);
    this.stopEditing.emit();
  }

  onCancel() {
    this.stopEditing.emit();
  }

  private resetLocalForm(form: any) {
    form.resetForm();
    this.formModel = { name: '', description: '' };
  }
}
