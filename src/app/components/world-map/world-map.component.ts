import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

interface World {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  progress: number;
  totalQuests: number;
  completedQuests: number;
  isUnlocked: boolean;
}

@Component({
  selector: 'app-world-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './world-map.component.html',
  styleUrls: ['./world-map.component.css']
})
export class WorldMapComponent {
  @Output() selectWorldEvent = new EventEmitter<World>();

  worlds: World[] = [
    {
      id: 'work',
      name: 'Reino do Trabalho',
      icon: '💼',
      color: '#4834d4',
      description: 'Conquiste suas metas profissionais',
      progress: 65,
      totalQuests: 8,
      completedQuests: 5,
      isUnlocked: true
    },
    {
      id: 'health',
      name: 'Templo da Saúde',
      icon: '🏃‍♂️',
      color: '#ff6b6b',
      description: 'Fortaleça seu corpo e mente',
      progress: 40,
      totalQuests: 6,
      completedQuests: 2,
      isUnlocked: true
    },
    {
      id: 'study',
      name: 'Academia dos Estudos',
      icon: '📚',
      color: '#feca57',
      description: 'Expanda seu conhecimento',
      progress: 25,
      totalQuests: 4,
      completedQuests: 1,
      isUnlocked: true
    },
    {
      id: 'personal',
      name: 'Jardim Pessoal',
      icon: '🌱',
      color: '#48ca7f',
      description: 'Desenvolva seus hobbies',
      progress: 80,
      totalQuests: 5,
      completedQuests: 4,
      isUnlocked: true
    },
    {
      id: 'finance',
      name: 'Fortaleza Financeira',
      icon: '💰',
      color: '#ff9ff3',
      description: 'Organize suas finanças',
      progress: 10,
      totalQuests: 3,
      completedQuests: 0,
      isUnlocked: false
    },
    {
      id: 'social',
      name: 'Vila dos Relacionamentos',
      icon: '👥',
      color: '#54a0ff',
      description: 'Cultive suas amizades',
      progress: 0,
      totalQuests: 0,
      completedQuests: 0,
      isUnlocked: false
    }
  ];

  selectedWorldId: string | null = null;

  selectWorld(world: World) {
    if (!world.isUnlocked) {
      return;
    }
    
    this.selectedWorldId = world.id;
    
    // Pequeno delay para a animação
    setTimeout(() => {
      this.selectWorldEvent.emit(world);
    }, 300);
  }

  getProgressColor(progress: number): string {
    if (progress >= 80) return '#48ca7f';
    if (progress >= 60) return '#feca57';
    if (progress >= 40) return '#ff9ff3';
    return '#ff6b6b';
  }
}