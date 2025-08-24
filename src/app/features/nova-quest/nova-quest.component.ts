import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface QuestData {
  id: string;
  title: string;
  category: string;
  type: 'main' | 'side' | 'daily' | 'event';
  description: string;
  objectives: string[];
  rewards: string[];
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'legendary';
  estimatedTime: number;
  location?: string;
  prerequisites?: string;
  priority: 'low' | 'medium' | 'high';
  npcGiver?: string;
  tags: string[];
  status: 'available' | 'completed';
  createdAt: string;
  updatedAt: string;
}

@Component({
  selector: 'app-nova-quest',
  standalone: true,
  imports: [
    CommonModule,          // Para *ngIf e *ngFor
    ReactiveFormsModule    // Para [formGroup] e formControlName
  ],
  templateUrl: './nova-quest.component.html',
  styleUrls: ['./nova-quest.component.css']
})
export class NovaQuestComponent implements OnInit {
  questForm: FormGroup;
  successMessage: string | null = null;
  errorMessage: string | null = null;
  showPreview = false;
  isSubmitting: boolean = false;

questTypes = [
  { id: 'explore', value: 'exploration', name: 'Exploração', icon: '🧭', description: 'Descubra novas áreas e segredos.' },
  { id: 'battle', value: 'battle', name: 'Batalha', icon: '⚔️', description: 'Enfrente inimigos e chefes.' },
  { id: 'puzzle', value: 'puzzle', name: 'Puzzle', icon: '🧩', description: 'Resolva enigmas e desafios lógicos.' }
];

priorities = [
  { id: 'high', value: 'high', label: 'Alta' },
  { id: 'medium', value: 'medium', label: 'Média' },
  { id: 'low', value: 'low', label: 'Baixa' }
];

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.questForm = this.formBuilder.group({
      title: ['', Validators.required],
      category: [''],
      type: ['', Validators.required],
      description: ['', Validators.required],
      objectives: [''],
      rewards: [''],
      difficulty: ['medium'],
      estimatedTime: [0],
      location: [''],
      prerequisites: [''],
      priority: ['', Validators.required],
      npcGiver: [''],
      tags: ['']
    });
  }

  ngOnInit(): void {
    this.questForm.valueChanges.subscribe(() => {
      this.showPreview = this.questForm.valid;
    });
  }

  onSubmit(): void {
    if (this.questForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.errorMessage = '';

      const questData: QuestData = this.prepareQuestData();

      // Simular envio
      setTimeout(() => {
        try {
          console.log('Dados da Quest:', questData);

          this.successMessage = 'Quest criada com sucesso! 🎉';
          this.resetForm();

          setTimeout(() => {
            this.router.navigate(['/quest-board']);
          }, 2000);

        } catch (error) {
          this.errorMessage = 'Erro ao criar quest. Tente novamente.';
          console.error(error);
        } finally {
          this.isSubmitting = false;
        }
      }, 1500);
    } else {
      this.errorMessage = 'Por favor, preencha todos os campos obrigatórios.';
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    if (confirm('Tem certeza que deseja cancelar? Todos os dados serão perdidos.')) {
      this.router.navigate(['/quest-board']);
    }
  }

  private prepareQuestData(): QuestData {
    const formValue = this.questForm.value;

    return {
      id: this.generateQuestId(),
      title: formValue.title.trim(),
      category: formValue.category?.trim() || '',
      type: formValue.type,
      description: formValue.description.trim(),
      objectives: this.parseListInput(formValue.objectives || ''),
      rewards: this.parseListInput(formValue.rewards || ''),
      difficulty: formValue.difficulty,
      estimatedTime: formValue.estimatedTime,
      location: formValue.location?.trim(),
      prerequisites: formValue.prerequisites?.trim(),
      priority: formValue.priority,
      npcGiver: formValue.npcGiver?.trim(),
      tags: this.parseTagsInput(formValue.tags || ''),
      status: 'available',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  private parseListInput(input: string): string[] {
    return input
      .split('\n')
      .map(item => item.trim().replace(/^[•\-\*]\s*/, ''))
      .filter(item => item.length > 0);
  }

  private parseTagsInput(input: string): string[] {
    return input
      .split(',')
      .map(tag => tag.trim().toLowerCase())
      .filter(tag => tag.length > 0);
  }

  private generateQuestId(): string {
    return 'quest_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private resetForm(): void {
    this.questForm.reset({
      type: 'side',
      priority: 'medium',
      difficulty: 'medium',
      estimatedTime: 0
    });
    this.showPreview = false;
  }

  private markFormGroupTouched(): void {
    Object.keys(this.questForm.controls).forEach(key => {
      const control = this.questForm.get(key);
      control?.markAsTouched();
    });
  }

  // Labels para exibição no template
  getQuestTypeLabel(): string {
    const type = this.questForm.get('type')?.value;
    const labels: { [key: string]: string } = {
      'main': '👑 Principal',
      'side': '⭐ Secundária',
      'daily': '📅 Diária',
      'event': '🎉 Evento'
    };
    return labels[type] || 'Tipo não selecionado';
  }

  getDifficultyLabel(): string {
    const difficulty = this.questForm.get('difficulty')?.value;
    const labels: { [key: string]: string } = {
      'easy': '🟢 Fácil',
      'medium': '🟡 Médio',
      'hard': '🔴 Difícil',
      'expert': '⚫ Expert',
      'legendary': '🏆 Lendário'
    };
    return labels[difficulty] || 'Dificuldade não selecionada';
  }

  // Validação no template
  isFieldInvalid(fieldName: string): boolean {
    const field = this.questForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.questForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return 'Este campo é obrigatório';
      if (field.errors['minlength']) return `Mínimo de ${field.errors['minlength'].requiredLength} caracteres`;
      if (field.errors['maxlength']) return `Máximo de ${field.errors['maxlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `Valor mínimo: ${field.errors['min'].min}`;
      if (field.errors['max']) return `Valor máximo: ${field.errors['max'].max}`;
    }
    return '';
  }
}