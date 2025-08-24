import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface OnboardingStep {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.css']
})
export class OnboardingComponent {
  @Output() complete = new EventEmitter<void>();

  currentStep = 0;
  steps: OnboardingStep[] = [
    {
      title: 'Bem-vindo ao QuestApp!',
      description: 'Transforme suas tarefas diárias em aventuras épicas e conquiste seus objetivos como um verdadeiro herói.',
      icon: '🎮'
    },
    {
      title: 'Explore Mundos',
      description: 'Cada área da sua vida é um mundo diferente. Trabalho, estudos, saúde - cada um com suas próprias questões.',
      icon: '🌍'
    },
    {
      title: 'Complete Missões',
      description: 'Suas tarefas são missões. Complete-as para ganhar XP, subir de nível e desbloquear conquistas!',
      icon: '⚔️'
    },
    {
      title: 'Evolua Sempre',
      description: 'Acompanhe seu progresso, mantenha sequências e torne-se mais produtivo a cada dia.',
      icon: '📈'
    }
  ];

  nextStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
    } else {
      this.complete.emit();
    }
  }

  previousStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  skipOnboarding() {
    this.complete.emit();
  }

  get currentStepData(): OnboardingStep {
    return this.steps[this.currentStep];
  }

  get isLastStep(): boolean {
    return this.currentStep === this.steps.length - 1;
  }

  get progress(): number {
    return ((this.currentStep + 1) / this.steps.length) * 100;
  }
}