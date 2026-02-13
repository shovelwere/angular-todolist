import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../models/task';
import { TaskRow } from '../task-row/task-row';



@Component({
  selector: 'app-task-list',
  imports: [TaskRow],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  @Input()
  tasks!: Array<Task>;

  @Output() deleteTaskByIndexEvent = new EventEmitter<number>();
  @Output() editTaskByIndexEvent = new EventEmitter<number>();

  onDeleteByIndex(index: number){
    this.deleteTaskByIndexEvent.emit(index);

  }

  onEditByIndex(index: number){
    this.editTaskByIndexEvent.emit(index);
  }



}
