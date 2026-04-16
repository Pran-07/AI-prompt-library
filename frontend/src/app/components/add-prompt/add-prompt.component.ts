import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PromptService } from '../../services/prompt.service';

@Component({
  selector: 'app-add-prompt',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-prompt.component.html',
  styleUrls: ['./add-prompt.component.css']
})
export class AddPromptComponent {
  promptForm: FormGroup;
  submitting = false;
  submitError = '';
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private promptService: PromptService,
    private router: Router
  ) {
    this.promptForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(20)]],
      complexity: [5, [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  get title() { return this.promptForm.get('title')!; }
  get content() { return this.promptForm.get('content')!; }
  get complexity() { return this.promptForm.get('complexity')!; }

  getComplexityLabel(): string {
    const v = this.complexity.value;
    if (v <= 3) return 'Low';
    if (v <= 6) return 'Medium';
    return 'High';
  }

  getComplexityClass(): string {
    const v = this.complexity.value;
    if (v <= 3) return 'low';
    if (v <= 6) return 'med';
    return 'high';
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.promptForm.invalid) return;

    this.submitting = true;
    this.submitError = '';

    this.promptService.createPrompt(this.promptForm.value).subscribe({
      next: (prompt) => {
        this.router.navigate(['/prompts', prompt.id]);
      },
      error: (err) => {
        const errors = err.error?.errors;
        if (errors) {
          this.submitError = Object.values(errors).join(' ');
        } else {
          this.submitError = 'Failed to create prompt. Please try again.';
        }
        this.submitting = false;
      }
    });
  }
}
