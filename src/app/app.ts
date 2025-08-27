import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task'; // 1. Importar o serviço

// Definindo a "forma" de um objeto Task.
export interface Task {
  id?: number;
  description: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
// 2. Implementar OnInit para buscar dados na inicialização
export class AppComponent implements OnInit {

  tasks: Task[] = []; // A lista agora começa vazia
  newTaskDescription: string = '';

  // 3. Injetar o TaskService no construtor
  constructor(private taskService: TaskService) {}

  // 4. ngOnInit é um método que roda automaticamente quando o componente é criado
  ngOnInit(): void {
    this.loadTasks();
  }

  // Método para carregar as tarefas da API
  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasksFromApi => {
      this.tasks = tasksFromApi;
    });
  }

  // Método para adicionar uma tarefa via API
  addTask(): void {
    if (this.newTaskDescription.trim()) {
      const newTask: Task = {
        description: this.newTaskDescription,
        done: false
      };
      this.taskService.addTask(newTask).subscribe(savedTask => {
        this.tasks.push(savedTask); // Adiciona a tarefa retornada (com ID) à lista
        this.newTaskDescription = ''; // Limpa o campo
      });
    }
  }

  // Método para deletar uma tarefa via API
  deleteTask(taskToDelete: Task): void {
    if (taskToDelete.id) { // Só podemos deletar se a tarefa tiver um ID
      this.taskService.deleteTask(taskToDelete.id).subscribe(() => {
        // Se a chamada à API for bem-sucedida, removemos da lista na tela
        this.tasks = this.tasks.filter(task => task.id !== taskToDelete.id);
      });
    }
  }

  // Método para atualizar o status da tarefa (concluída ou não)
  toggleDone(task: Task): void {
    task.done = !task.done; // Inverte o status
    this.taskService.updateTask(task).subscribe(); // Envia a atualização para a API
  }
}