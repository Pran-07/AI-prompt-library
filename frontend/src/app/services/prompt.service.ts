import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Prompt {
  id: number;
  title: string;
  content: string;
  complexity: number;
  created_at: string;
  view_count?: number;
}

export interface CreatePromptDto {
  title: string;
  content: string;
  complexity: number;
}

@Injectable({ providedIn: 'root' })
export class PromptService {
  private apiUrl = '/prompts';

  constructor(private http: HttpClient) {}

  getPrompts(): Observable<Prompt[]> {
    return this.http.get<Prompt[]>(`${this.apiUrl}/`);
  }

  getPrompt(id: number): Observable<Prompt> {
    return this.http.get<Prompt>(`${this.apiUrl}/${id}/`);
  }

  createPrompt(data: CreatePromptDto): Observable<Prompt> {
    return this.http.post<Prompt>(`${this.apiUrl}/`, data);
  }
}
