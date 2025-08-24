import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppComponent } from './app.component';
import { QuestBoardComponent } from './features/quest-board/quest-board.component';
import { NovaQuestComponent } from './features/nova-quest/nova-quest.component';

// Novos componentes
import { SplashComponent } from './components/splash/splash.component';
import { OnboardingComponent } from './components/onboarding/onboarding.component';
import { WorldMapComponent } from './components/world-map/world-map.component';

// Definir as rotas
const routes: Routes = [
  { path: '', redirectTo: '/quest-board', pathMatch: 'full' },
  { path: 'quest-board', component: QuestBoardComponent },
  { path: 'nova-quest', component: NovaQuestComponent },
  { path: '**', redirectTo: '/quest-board' }
];

@NgModule({
  declarations: [
    // Apenas componentes NÃO standalone vão aqui
    // Se seus componentes são standalone, remova-os daqui
  ],
  imports: [
    BrowserModule,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ReactiveFormsModule,
    NgClass,
    HttpClientModule,
    BrowserAnimationsModule,
    RouterModule.forRoot(routes, {
      enableTracing: false,
      useHash: false
    }),
    // Para componentes standalone, importe aqui:
    AppComponent,
    QuestBoardComponent,
    NovaQuestComponent,
    SplashComponent,
    OnboardingComponent,
    WorldMapComponent
  ],
  providers: []
})
export class AppModule {}