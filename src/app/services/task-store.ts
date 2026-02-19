import { Injectable, signal, computed } from '@angular/core';

export interface Task{
  name: string;
  description: string;
  isCompleted: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskStore {
  tasks = signal<Task[]>([]); // inicializa um array de Tasks vazio
  editingIndex = signal<number | null>(null); // inicializa o modo de edição como 'null'(off)

  taskBeingEdited = computed(() => { // computed recebe a saída de outros signals
    const idx = this.editingIndex();
    const arr = this.tasks();
    return idx !== null ? arr[idx] : null; // retorna a tarefa sendo editada (se houver)
  })

  add(task: Task){
    this.tasks.update(ts => [...ts, task]);
  }

  update(index: number, partial: Partial<Task>){
    this.tasks.update(ts => ts.map((t, i) => i === index ? ({...t, ...partial}) : t)); // atualiza só a tarefa editada e mantém as outras.
  }

  delete(index: number){
    this.tasks.update(ts => ts.filter((_, i) => i !== index)); // atualiza apenas as tarefas cujo indice não foi selecionado
    const currTask = this.editingIndex(); // obtém o modo de edição
    if (currTask === index){
      this.stopEdit(); // interrompe a edição caso a tarefa sendo editada seja deletada
    }else if (currTask !== null && currTask > index){
      this.editingIndex.set(currTask - 1); // atualiza a posição das tarefas posicionadas após a tarefa deletada
    }
  }

  startEdit(index: number){
    this.editingIndex.set(index);
  }

  stopEdit(){
    this.editingIndex.set(null);
  }


}
