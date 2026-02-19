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

  tasks: Task[] = [];
  taskIndexToEdit!: number | null; // null quando não há edição


  deleteAndUpdateTasks(index: number){
    this.tasks.splice(index, 1);

    // caso deletou uma tarefa em modo de edição, encerrar edição
    if (this.taskIndexToEdit === index) {
      this.disableEditMode();
    } else if (this.taskIndexToEdit !== null && this.taskIndexToEdit > index){
      // corrige o index quando uma tarefa é removida antes da tarefa em modo de edição atual (caso exista)
      this.taskIndexToEdit = this.taskIndexToEdit - 1;
    }
  }

  enableEditMode(index: number){
    this.taskIndexToEdit = index;
  }
  // Add this method
  disableEditMode() {
    this.taskIndexToEdit = null; // null = sem edição ativa
  }




}
