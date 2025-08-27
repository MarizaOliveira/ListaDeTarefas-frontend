import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../app'; // Reutilizando a interface que já criamos

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // A URL base da nossa API Spring Boot
  private apiUrl = 'http://localhost:8080/api/tasks';

  // Injetamos o HttpClient para podermos fazer as requisições
  constructor(private http: HttpClient) { }

  // Método para buscar todas as tarefas (GET)
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // Método para adicionar uma nova tarefa (POST)
  // Omitimos o tipo de retorno Task, pois o backend já retorna a tarefa com ID
  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  // Método para deletar uma tarefa (DELETE)
  deleteTask(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`; // Constrói a URL -> /api/tasks/1
    return this.http.delete<void>(url);
  }

  // Método para atualizar o status de uma tarefa (PUT)
  updateTask(task: Task): Observable<Task> {
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.put<Task>(url, task);
  }
}