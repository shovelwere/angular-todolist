import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../services/task-store/task-store';

export type TaskAction = // union type (TaskAction só pode ser de um dos tipos abaixo por vez)
| {type: 'edit'; index: number}
| {type: 'delete'; index: number}
| {type: 'toggle-complete'; index: number, isCompleted: boolean};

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
    this.action.emit({type: 'delete', index: this.index});
  }
  onEdit(){
    console.log("edit!")
    this.action.emit({type: 'edit', index: this.index});
  }

  onToggleComplete() {
  this.action.emit({
    type: 'toggle-complete',
    index: this.index,
    isCompleted: this.task.isCompleted,
  });
}

  taskClasses(){
    return {'task-complete': this.task.isCompleted == true};
  }
}
