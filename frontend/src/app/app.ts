import { Component, inject} from '@angular/core';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';
import { TaskStore } from './services/task-store/task-store';
import { TaskAction } from './components/task-row/task-row';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [TaskList, TaskForm, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title: string = 'tasker';

  taskStore = inject(TaskStore);

  onTaskListAction(event: TaskAction){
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
