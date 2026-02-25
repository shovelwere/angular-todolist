import { Component, EventEmitter, Output, OnInit, inject } from '@angular/core';
import { TaskRow, TaskAction } from '../task-row/task-row';
import { TaskStore } from '../../services/task-store/task-store';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EditModal } from '../edit-modal/edit-modal';

@Component({
  selector: 'app-task-list',
  imports: [TaskRow],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  private store = inject(TaskStore);

  private modal = inject(NgbModal);
  readonly tasks = this.store.tasks;

  @Output() action = new EventEmitter<TaskAction>();

  ngOnInit(): void {
    this.store.loadAll();
  }

  onRowAction(action: TaskAction) {
    const task = this.tasks()[action.index];

    if (action.type === 'toggle-complete') {
      const updated = {
        ...task,
        isCompleted: action.isCompleted,
      };

      this.store.update(updated);
    }

    if (action.type === 'edit') {
      const ref = this.modal.open(EditModal, {
        size: 'lg',
        centered: true,
        backdrop: 'static',
      });

      // passa a task para o modal (como @Input)
      ref.componentInstance.task = task;
    }
    if (action.type === 'delete') {
      this.store.delete(task.id);
    }
  }
}
