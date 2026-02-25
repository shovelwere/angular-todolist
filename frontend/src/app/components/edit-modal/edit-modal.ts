import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TaskStore, Task } from '../../services/task-store/task-store';

@Component({
  selector: 'app-edit-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-modal.html',
  styleUrl: './edit-modal.css',
})
export class EditModal implements OnInit {
  private fb = inject(FormBuilder);
  private store = inject(TaskStore);
  activeModal = inject(NgbActiveModal);

  @Input() task!: Task;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    description: ['', [Validators.maxLength(200)]]
  });

  ngOnInit() {
    if (this.task) {
      this.form.patchValue({
        name: this.task.name,
        description: this.task.description,
      });
    }
  }

  save() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, description } = this.form.value;
    this.store.update({
      ...this.task,
      name: name!,
      description: description ?? ''
    } as Task);

    this.activeModal.dismiss('saved');
  }

  cancel() {
    this.activeModal.dismiss('cancel');
  }
}
