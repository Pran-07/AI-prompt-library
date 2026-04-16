import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PromptService, Prompt } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './prompt-detail.component.html',
  styleUrls: ['./prompt-detail.component.css']
})
export class PromptDetailComponent implements OnInit {
  prompt: Prompt | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private promptService: PromptService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.promptService.getPrompt(id).subscribe({
      next: (data) => {
        this.prompt = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Prompt not found or backend unreachable.';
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
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  copyContent(): void {
    if (this.prompt) {
      navigator.clipboard.writeText(this.prompt.content);
    }
  }
}
