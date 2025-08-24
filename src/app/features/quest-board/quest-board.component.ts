import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'main' | 'side' | 'daily' | 'event';
  category: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'legendary';
  priority: 'low' | 'medium' | 'high';
  status: 'available' | 'active' | 'completed' | 'failed';
  estimatedTime?: number;
  location?: string;
  npcGiver?: string;
  objectives?: string[];
  rewards?: string[];
  tags?: string[];
  prerequisites?: string;
  createdAt: string;
  updatedAt: string;
}

@Component({
  selector: 'app-quest-board',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],

  templateUrl: './quest-board.component.html',
  styleUrls: ['./quest-board.component.css']
})

export class QuestBoardComponent implements OnInit, OnDestroy {
  @Input() selectedWorld: any;
  quests: Quest[] = [];
  filteredQuests: Quest[] = [];
  paginatedQuests: Quest[] = [];
  
  // Estados da interface
  isLoading = true;
  showFilters = false;
  selectedQuest: Quest | null = null;
  
  // Estatísticas
  totalQuests = 0;
  completedQuests = 0;
  activeQuests = 0;
  availableQuests = 0;
  
  // Paginação
  currentPage = 1;
  itemsPerPage = 12;
  totalPages = 0;
  
  // Formulário de filtros
  filterForm: FormGroup;

  private destroy$ = new Subject<void>();

  constructor(
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.filterForm = this.createFilterForm();
  }

  ngOnInit(): void {
    this.loadQuests();
    this.setupFilterSubscription();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createFilterForm(): FormGroup {
    // inicializa com strings vazias para evitar null ao resetar
    return this.formBuilder.group({
      search: [''],
      type: [''],
      category: [''],
      difficulty: [''],
      priority: [''],
      status: [''],
      location: ['']
    });
  }

  private setupFilterSubscription(): void {
    this.filterForm.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());
  }

  async loadQuests(): Promise<void> {
    this.isLoading = true;
    
    try {
      // Simular carregamento de dados
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Dados mock - substitua pela sua API
      this.quests = this.getMockQuests();
      this.filteredQuests = [...this.quests];
      this.updateStatistics();
      this.updatePagination();
      
    } catch (error) {
      console.error('Erro ao carregar quests:', error);
    } finally {
      this.isLoading = false;
    }
  }

  refreshQuests(): void {
    this.loadQuests();
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  applyFilters(): void {
    const filters = this.filterForm.value as {
      search?: string | null;
      type?: string | null;
      category?: string | null;
      difficulty?: string | null;
      priority?: string | null;
      status?: string | null;
      location?: string | null;
    };
    
    this.filteredQuests = this.quests.filter(quest => {
      return (
        this.matchesSearch(quest, filters.search) &&
        this.matchesSelect(quest.type, filters.type) &&
        this.matchesSelect(quest.category, filters.category) &&
        this.matchesSelect(quest.difficulty, filters.difficulty) &&
        this.matchesSelect(quest.priority, filters.priority) &&
        this.matchesSelect(quest.status, filters.status) &&
        this.matchesLocation(quest, filters.location)
      );
    });
    
    this.currentPage = 1;
    this.updatePagination();
  }

  clearFilters(): void {
    // evita nulls no form após reset
    this.filterForm.reset({
      search: '',
      type: '',
      category: '',
      difficulty: '',
      priority: '',
      status: '',
      location: ''
    });
    this.filteredQuests = [...this.quests];
    this.currentPage = 1;
    this.updatePagination();
  }

  private matchesSearch(quest: Quest, search?: string | null): boolean {
    if (!search) return true;
    const s = search.toLowerCase();
    return !! (
      quest.title.toLowerCase().includes(s) ||
      quest.description.toLowerCase().includes(s) ||
      (quest.npcGiver && quest.npcGiver.toLowerCase().includes(s)) ||
      (quest.tags && quest.tags.some(tag => tag.toLowerCase().includes(s)))
    );
  }

  private matchesSelect(value: string | undefined, filter?: string | null): boolean {
    return !filter || value === filter;
  }

  private matchesLocation(quest: Quest, location?: string | null): boolean {
    if (!location) return true;
    return quest.location ? quest.location.toLowerCase().includes(location.toLowerCase()) : false;
  }

  private updateStatistics(): void {
    this.totalQuests = this.quests.length;
    this.completedQuests = this.quests.filter(q => q.status === 'completed').length;
    this.activeQuests = this.quests.filter(q => q.status === 'active').length;
    this.availableQuests = this.quests.filter(q => q.status === 'available').length;
  }

  private updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredQuests.length / this.itemsPerPage);
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedQuests = this.filteredQuests.slice(startIndex, endIndex);
  }

  // Métodos de paginação
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(this.totalPages, start + maxVisible - 1);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  // Ações das quests
  acceptQuest(quest: Quest): void {
    if (confirm(`Aceitar a quest "${quest.title}"?`)) {
      quest.status = 'active';
      this.updateStatistics();
      console.log('Quest aceita:', quest);
    }
  }

  viewQuestDetails(quest: Quest): void {
    this.selectedQuest = quest;
  }

  editQuest(quest: Quest): void {
    this.router.navigate(['/nova-quest'], { 
      queryParams: { edit: quest.id } 
    });
  }

  deleteQuest(quest: Quest): void {
    if (confirm(`Tem certeza que deseja excluir a quest "${quest.title}"?`)) {
      this.quests = this.quests.filter(q => q.id !== quest.id);
      this.applyFilters();
      this.updateStatistics();
      console.log('Quest excluída:', quest);
    }
  }

  closeQuestModal(): void {
    this.selectedQuest = null;
  }

  acceptQuestFromModal(): void {
    if (this.selectedQuest) {
      this.acceptQuest(this.selectedQuest);
      this.closeQuestModal();
    }
  }

  // Permissões
  canEditQuest(quest: Quest): boolean {
    return quest.status !== 'completed';
  }

  canDeleteQuest(quest: Quest): boolean {
    return quest.status === 'available';
  }

  // Utilitários para o template
  trackByQuestId(index: number, quest: Quest): string {
    return quest.id;
  }

  getQuestTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'main': '👑 Principal',
      'side': '⭐ Secundária',
      'daily': '📅 Diária',
      'event': '🎉 Evento'
    };
    return labels[type] || type;
  }

  getDifficultyLabel(difficulty: string): string {
    const labels: { [key: string]: string } = {
      'easy': 'Fácil',
      'medium': 'Médio',
      'hard': 'Difícil',
      'expert': 'Expert',
      'legendary': 'Lendário'
    };
    return labels[difficulty] || difficulty;
  }

  getDifficultyIcon(difficulty: string): string {
    const icons: { [key: string]: string } = {
      'easy': '🟢',
      'medium': '🟡',
      'hard': '🔴',
      'expert': '⚫',
      'legendary': '🏆'
    };
    return icons[difficulty] || '❓';
  }

  getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      'low': 'Baixa',
      'medium': 'Média',
      'high': 'Alta'
    };
    return labels[priority] || priority;
  }

  getPriorityIcon(priority: string): string {
    const icons: { [key: string]: string } = {
      'low': '🔽',
      'medium': '➡️',
      'high': '🔼'
    };
    return icons[priority] || '➡️';
  }

  getObjectivesList(objectives: string[] | string): string[] {
    if (Array.isArray(objectives)) return objectives;
    if (typeof objectives === 'string') {
      return objectives.split('\n').map(obj => obj.trim()).filter(obj => obj.length > 0);
    }
    return [];
  }

  getRewardsList(rewards: string[] | string): string[] {
    if (Array.isArray(rewards)) return rewards;
    if (typeof rewards === 'string') {
      return rewards.split('\n').map(reward => reward.trim()).filter(reward => reward.length > 0);
    }
    return [];
  }

  getTagsList(tags: string[] | string): string[] {
    if (Array.isArray(tags)) return tags;
    if (typeof tags === 'string') {
      return tags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    }
    return [];
  }

  private getMockQuests(): Quest[] {
    return [
      {
        id: 'quest_1',
        title: 'A Espada Perdida',
        description: 'Encontre a lendária espada perdida nas profundezas da Floresta Sombria.',
        type: 'main',
        category: 'exploration',
        difficulty: 'hard',
        priority: 'high',
        status: 'available',
        estimatedTime: 45,
        location: 'Floresta Sombria',
        npcGiver: 'Mestre Aldric',
        objectives: ['Explorar a Floresta Sombria', 'Derrotar o Guardião', 'Recuperar a espada'],
        rewards: ['1500 XP', '1000 Gold', 'Espada Lendária'],
        tags: ['aventura', 'combate', 'tesouro'],
        prerequisites: 'Level 20+',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'quest_2',
        title: 'Coleta de Ervas Mágicas',
        description: 'Colete 10 ervas mágicas raras para o alquimista da vila.',
        type: 'side',
        category: 'collection',
        difficulty: 'easy',
        priority: 'medium',
        status: 'available',
        estimatedTime: 20,
        location: 'Jardins de Crystal',
        npcGiver: 'Alquimista Zara',
        objectives: ['Coletar 10 Ervas Mágicas', 'Retornar para Zara'],
        rewards: ['500 XP', '200 Gold', 'Poção de Mana'],
        tags: ['coleta', 'fácil', 'alquimia'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: 'quest_3',
        title: 'Defesa da Vila',
        description: 'Proteja a vila do ataque iminente dos orcs.',
        type: 'event',
        category: 'combat',
        difficulty: 'expert',
        priority: 'high',
        status: 'active',
        estimatedTime: 60,
        location: 'Vila de Pedraverde',
        npcGiver: 'Capitão Marcus',
        objectives: ['Defender as muralhas', 'Derrotar o líder orc', 'Salvar os civis'],
        rewards: ['2000 XP', '1500 Gold', 'Armadura de Elite'],
        tags: ['combate', 'evento', 'defesa'],
        prerequisites: 'Level 25+',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
  }
}
