import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task';


@Component({
  selector: 'app-task-row',
  imports: [FormsModule],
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

  taskClasses(){
    return {'task-complete': this.task.isCompleted == true};
  }
}
