import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Import your components
import { SplashComponent } from './components/splash/splash.component';
import { OnboardingComponent } from './components/onboarding/onboarding.component';
import { WorldMapComponent } from './components/world-map/world-map.component';
import { QuestBoardComponent } from './features/quest-board/quest-board.component';

// Import animations
import { trigger, state, style, transition, animate } from '@angular/animations';

// ===============================
// Interfaces
// ===============================
interface World {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
  level?: number;
  xp?: number;
  maxXp?: number;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  world: string;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  xp: number;
  deadline?: Date;
  priority: 'Alta' | 'Média' | 'Baixa';
  completed: boolean;
  progress: number;
  createdAt: Date;
  completedAt?: Date;
  tags: string[];
  streak?: number;
}

interface ProductivityWorld {
  id: string;
  name: string;
  description: string;
  level: number;
  xp: number;
  maxXp: number;
  color: string;
  icon: string;
  quests: Quest[];
  totalQuestsCompleted: number;
  currentStreak: number;
}

interface UserStats {
  totalXP: number;
  totalQuests: number;
  completedQuests: number;
  currentStreak: number;
  longestStreak: number;
  averageXPPerDay: number;
  favoriteWorld: string;
}

interface Settings {
  notifications: boolean;
  darkTheme: boolean;
  sounds: boolean;
  dailyXpGoal: number;
  autoSave: boolean;
  showAnimations: boolean;
}

type Screen = 'splash' | 'onboarding' | 'worldMap' | 'questBoard' | 'productivityHub';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    SplashComponent,
    OnboardingComponent,
    WorldMapComponent,
    QuestBoardComponent
  ],
  template: `
    <div class="app-container">
      <!-- Splash Screen -->
      <app-splash 
        *ngIf="currentScreen === 'splash'"
        [@fadeTransition]
        (complete)="navigateToScreen('onboarding')">
      </app-splash>

      <!-- Onboarding Screen -->
      <app-onboarding 
        *ngIf="currentScreen === 'onboarding'"
        [@slideTransition]
        (complete)="navigateToScreen('worldMap')">
      </app-onboarding>

      <!-- World Map Screen -->
      <app-world-map 
        *ngIf="currentScreen === 'worldMap'"
        [@fadeTransition]
        (selectWorldEvent)="onSelectWorld($event)">
      </app-world-map>

      <!-- Quest Board Screen -->
      <app-quest-board 
        *ngIf="currentScreen === 'questBoard' && selectedWorld"
        [@slideTransition]
        [selectedWorld]="selectedWorld"
        (back)="navigateToScreen('worldMap')">
      </app-quest-board>

      <!-- Productivity Hub -->
      <div *ngIf="currentScreen === 'productivityHub'" [@fadeTransition] class="hero-container">
        <header class="hero-header">
          <div class="user-info">
            <div class="avatar">🎮</div>
            <div class="user-details">
              <h2>{{ userName }}</h2>
              <div class="level-badge">Nível Global: {{ userLevel }}</div>
            </div>
          </div>
          
          <!-- Configurações -->
          <div class="settings-container">
            <button class="settings-btn" (click)="toggleSettingsMenu()">⚙️</button>
            <div class="settings-menu" *ngIf="showSettingsMenu">
              <div class="settings-header">
                <h3>⚙️ Configurações</h3>
                <button class="close-btn" (click)="closeSettingsMenu()">✕</button>
              </div>
              <div class="settings-content">
                <div class="setting-item">
                  <label>
                    <input type="checkbox" 
                           [checked]="settings.notifications" 
                           (change)="toggleSetting('notifications')">
                    🔔 Notificações
                  </label>
                </div>
                <div class="setting-item">
                  <label>
                    <input type="checkbox" 
                           [checked]="settings.darkTheme" 
                           (change)="toggleSetting('darkTheme')">
                    🌙 Tema Escuro
                  </label>
                </div>
                <div class="setting-item">
                  <label>
                    <input type="checkbox" 
                           [checked]="settings.sounds" 
                           (change)="toggleSetting('sounds')">
                    🔊 Sons
                  </label>
                </div>
                <div class="setting-item">
                  <label>📈 Meta Diária de XP:</label>
                  <input type="number" 
                         [value]="settings.dailyXpGoal" 
                         (input)="updateDailyGoal($any($event.target).value)"
                         min="100" 
                         max="5000" 
                         step="50">
                </div>
                <div class="setting-divider"></div>
                <div class="setting-item">
                  <button class="stats-btn" (click)="openStatsModal()">📊 Ver Estatísticas</button>
                </div>
                <div class="setting-item">
                  <button class="backup-btn" (click)="exportData()">💾 Backup de Dados</button>
                </div>
                <div class="setting-item">
                  <button class="back-btn" (click)="navigateToScreen('worldMap')">🔙 Voltar ao Mapa</button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <h1 class="main-title">Escolha Seu Mundo</h1>

        <div class="worlds-container">
          <div class="world-card" *ngFor="let world of productivityWorlds">
            <div class="world-icon">{{ world.icon }}</div>
            <div class="world-info">
              <h3>{{ world.name }}</h3>
              <p>{{ world.description }}</p>
              <div class="world-level">Nv. {{ world.level }}</div>
              <div class="xp-bar">
                <div class="xp-progress" 
                     [style.width.%]="(world.xp / world.maxXp) * 100"></div>
              </div>
              <div class="xp-text">{{ world.xp }}/{{ world.maxXp }} XP</div>
              <div class="world-quests" *ngIf="getFilteredQuests(world).length > 0">
                <h4>Quests Ativas:</h4>
                <div class="quest-item" *ngFor="let quest of getFilteredQuests(world)">
                  <div class="quest-info">
                    <span class="quest-title">{{ quest.title }}</span>
                    <span class="quest-xp">+{{ quest.xp }} XP</span>
                  </div>
                  <div class="quest-actions">
                    <button *ngIf="quest.progress === 0" 
                            class="start-quest-btn" 
                            (click)="startQuest(quest)">
                      Iniciar Quest
                    </button>
                    <button *ngIf="quest.progress > 0 && !quest.completed" 
                            class="complete-quest-btn" 
                            (click)="completeQuest(quest)">
                      Completar
                    </button>
                    <span *ngIf="quest.completed" class="completed-badge">✅ Completa</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Botão que abre a rota do NovaQuestComponent -->
        <a routerLink="/nova-quest" class="new-quest-btn">+ Nova Quest</a>
      </div>

      <!-- Toast Message -->
      <div *ngIf="showToast" class="toast" [ngClass]="'toast-' + toastType">
        {{ toastMessage }}
      </div>

      <!-- Stats Modal -->
      <div *ngIf="showStatsModal" class="modal-overlay" (click)="closeStatsModal()">
        <div class="stats-modal" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <h3>📊 Suas Estatísticas</h3>
            <button class="close-btn" (click)="closeStatsModal()">✕</button>
          </div>
          <div class="stats-content">
            <div class="stat-item">
              <span class="stat-label">XP Total:</span>
              <span class="stat-value">{{ getTotalXP() }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Quests Completadas:</span>
              <span class="stat-value">{{ getTotalCompletedQuests() }}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Nível Global:</span>
              <span class="stat-value">{{ userLevel }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./app.component.css'],
  animations: [
    trigger('fadeTransition', [
      transition(':enter', [
        style({ opacity: 0 }), 
        animate('500ms ease', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideTransition', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }), 
        animate('600ms cubic-bezier(0.4,0,0.2,1)', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('400ms cubic-bezier(0.4,0,0.2,1)', style({ transform: 'translateX(-100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  currentScreen: Screen = 'splash';
  selectedWorld: World | null = null;

  showSettingsMenu = false;
  showStatsModal = false;

  userLevel = 25;
  userName = 'Productivity Hero';

  settings: Settings = {
    notifications: true,
    darkTheme: true,
    sounds: true,
    dailyXpGoal: 1000,
    autoSave: true,
    showAnimations: true
  };

  productivityWorlds: ProductivityWorld[] = [
    { 
      id: '1', 
      name: 'Trabalho', 
      description: 'Conquiste suas metas profissionais', 
      level: 12, 
      xp: 2400, 
      maxXp: 3000, 
      color: 'orange', 
      icon: '💼', 
      quests: [], 
      totalQuestsCompleted: 45, 
      currentStreak: 7 
    },
    { 
      id: '2', 
      name: 'Saúde', 
      description: 'Fortaleça corpo e mente', 
      level: 8, 
      xp: 1200, 
      maxXp: 2000, 
      color: 'green', 
      icon: '💚', 
      quests: [], 
      totalQuestsCompleted: 28, 
      currentStreak: 3 
    }
  ];

  toastMessage = '';
  toastType: 'success' | 'error' | 'warning' = 'success';
  showToast = false;

  ngOnInit() {
    this.applyTheme();
    if (this.settings.autoSave) {
      setInterval(() => this.saveDataToStorage(), 30000);
    }
  }

  navigateToScreen(screen: Screen) {
    this.currentScreen = screen;
    if (screen === 'worldMap') {
      this.selectedWorld = null;
    }
  }

  onSelectWorld(world: World) {
    this.selectedWorld = world;
    const productivityWorldNames = ['Trabalho', 'Saúde'];
    if (productivityWorldNames.includes(world.name)) {
      this.navigateToScreen('productivityHub');
    } else {
      this.navigateToScreen('questBoard');
    }
  }

  toggleSettingsMenu() {
    this.showSettingsMenu = !this.showSettingsMenu;
  }

  closeSettingsMenu() {
    this.showSettingsMenu = false;
  }

  toggleSetting(setting: keyof Settings) {
    (this.settings[setting] as boolean) = !(this.settings[setting] as boolean);
    this.applyTheme();
    this.saveDataToStorage();
  }

  updateDailyGoal(value: number) {
    this.settings.dailyXpGoal = Math.max(100, Math.min(5000, Number(value) || 0));
    this.saveDataToStorage();
  }

  applyTheme() {
    document.body.classList.toggle('light-theme', !this.settings.darkTheme);
  }

  startQuest(quest: Quest) {
    quest.progress = 25;
    this.showToastMessage(`Quest "${quest.title}" iniciada! 🚀`);
    this.saveDataToStorage();
  }

  completeQuest(quest: Quest) {
    quest.completed = true;
    quest.progress = 100;
    quest.completedAt = new Date();
    this.saveDataToStorage();
    this.showToastMessage(`Quest completa! +${quest.xp} XP 🏆`);
  }

  getFilteredQuests(world: ProductivityWorld): Quest[] {
    return world.quests;
  }

  showToastMessage(msg: string, type: 'success' | 'error' | 'warning' = 'success') {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 4000);
  }

  saveDataToStorage() {
    (window as any).productivityHeroData = {
      productivityWorlds: this.productivityWorlds,
      settings: this.settings,
      userName: this.userName,
      userLevel: this.userLevel
    };
  }

  exportData() {
    const data = {
      productivityWorlds: this.productivityWorlds,
      settings: this.settings,
      userName: this.userName,
      userLevel: this.userLevel,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    this.showToastMessage('Backup criado com sucesso! 💾');
  }

  openStatsModal() {
    this.showStatsModal = true;
  }

  closeStatsModal() {
    this.showStatsModal = false;
  }

  getTotalXP(): number {
    return this.productivityWorlds.reduce((total, world) => total + world.xp, 0);
  }

  getTotalCompletedQuests(): number {
    return this.productivityWorlds.reduce((total, world) => total + world.totalQuestsCompleted, 0);
  }
}