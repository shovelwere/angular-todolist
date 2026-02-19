import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../services/task-store';

export type TaskAction = // union type (TaskAction só pode ser de um dos tipos abaixo por vez)
| {type: 'edit'; index: number}
| {type: 'delete'; index: number};

@Component({
  selector: 'app-task-row',
  imports: [FormsModule],
  templateUrl: './task-row.html',
  styleUrl: './task-row.css',
})
export class TaskRow {
  @Input() task!: Task;
  @Input() index!: number;


  @Output() action = new EventEmitter<TaskAction>;


  onDelete(){
    console.log('delete!')
    this.action.emit({type: 'delete', index: this.index});
  }
  onEdit(){
    this.action.emit({type: 'edit', index: this.index});
  }

  taskClasses(){
    return {'task-complete': this.task.isCompleted == true};
  }
}
