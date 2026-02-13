import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../models/task';


@Component({
  selector: 'app-task-row',
  imports: [],
  templateUrl: './task-row.html',
  styleUrl: './task-row.css',
})
export class TaskRow {
  @Input() task!: Task;


  @Output() deleteTaskEvent = new EventEmitter<boolean>();
  @Output() editTaskEvent = new EventEmitter<boolean>();

  onDelete(){
    this.deleteTaskEvent.emit(true);
  }
  onEdit(){
    this.editTaskEvent.emit(true);
  }
}
