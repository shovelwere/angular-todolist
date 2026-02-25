// task-form.component.ts
import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UpperCasePipe } from '@angular/common';
import { Task, TaskStore } from '../../services/task-store/task-store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, UpperCasePipe],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnInit {
  @Input() title!: string;

  private fb = inject(FormBuilder);
  private store = inject(TaskStore);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    description: ['', [Validators.maxLength(200)]],
  });
  // ID reativo: null => add mode; number => edit mode
  taskId = signal<number | null>(null);

  ngOnInit() {
    this.store.loadAll(); // garante que os dados existem
  }

  get nameCtrl(){
    return this.form.controls.name;
  }

  onSubmitReactive() {

    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const { name, description } = this.form.value;
    this.store.add({
        name: name!,
        description: description ?? '',
        isCompleted: false,
      }as Task);
    this.form.reset();
    this.gotoTaskList()
  }

  private gotoTaskList() {
    this.router.navigate(['/tasks']);
  }
}
