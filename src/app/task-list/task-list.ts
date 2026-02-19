import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskRow, TaskAction } from '../task-row/task-row';
import { Task } from '../services/task-store';

@Component({
  selector: 'app-task-list',
  imports: [TaskRow],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input()
  tasks!: Array<Task>;

  @Output() action = new EventEmitter<TaskAction>();

  onRowAction(event: TaskAction){
    this.action.emit(event);
  }

}
