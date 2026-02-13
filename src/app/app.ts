import { Component, Output, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskList } from './task-list/task-list';
import { TaskForm } from './task-form/task-form';
import { Task } from './models/task';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TaskList, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title: string = 'tasker';

  @Output()
  tasks = new Array<Task>();

  editMode: boolean;
  taskIndexToEdit: number;

  constructor(){
    this.editMode = false;
    this.taskIndexToEdit = 0;
  }

  deleteAndUpdateTasks(index: number){
    this.tasks.splice(index, 1);
  }

  enableEditMode(index: number){
    this.taskIndexToEdit = index;
    this.editMode = true;
  }
  // Add this method
  disableEditMode() {
    this.editMode = false;
    this.taskIndexToEdit = 0; // Reset index to ensure clean state
  }


}
