import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PromptService, Prompt } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-list.component.html',
  styleUrls: ['./prompt-list.component.css']
})
export class PromptListComponent implements OnInit {
  prompts: Prompt[] = [];
  loading = true;
  error = '';

  constructor(private promptService: PromptService) {}

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (data) => {
        this.prompts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load prompts. Is the backend running?';
        this.loading = false;
      }
    });
  }

  getBadgeClass(complexity: number): string {
    if (complexity <= 3) return 'badge badge-low';
    if (complexity <= 6) return 'badge badge-med';
    return 'badge badge-high';
  }

  getBadgeLabel(complexity: number): string {
    if (complexity <= 3) return 'Low';
    if (complexity <= 6) return 'Medium';
    return 'High';
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
