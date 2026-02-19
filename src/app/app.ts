import { Component, inject} from '@angular/core';
import { TaskList } from './task-list/task-list';
import { TaskForm } from './task-form/task-form';
import { TaskStore } from './services/task-store';
import { TaskAction } from './task-row/task-row';


@Component({
  selector: 'app-root',
  imports: [TaskList, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title: string = 'tasker';

  taskStore = inject(TaskStore);

  onTaskListAction(event: TaskAction){
    console.log('[App] incoming action', event);
    switch (event.type){
      case 'edit':
        this.taskStore.startEdit(event.index);
        break;
      case 'delete':
        console.log('delete should have been working...')
        this.taskStore.delete(event.index);
        break;
    }
  }
}
