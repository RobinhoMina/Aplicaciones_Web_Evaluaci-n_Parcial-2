import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ParticipantService } from '../services/participant.service';

interface Participant {
  participantId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

@Component({
  selector: 'app-participant-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="participants-header">
      <h2>Participantes</h2>
      <a routerLink="/participants/add" class="add-btn">+ Agregar Nuevo Participante</a>
    </div>
    
    <div *ngIf="loading" class="loading">Cargando participantes...</div>
    <div *ngIf="error" class="error">Error al cargar participantes: {{ error }}</div>
    
    <div *ngIf="!loading && !error && participants.length > 0" class="participants-list">
      <div *ngFor="let p of participants" class="participant-card">
        <h3>{{ p.firstName }} {{ p.lastName }}</h3>
        <p class="participant-email">📧 {{ p.email }}</p>
        <p class="participant-phone">📞 {{ p.phoneNumber }}</p>
      </div>
    </div>
    
    <p *ngIf="!loading && !error && participants.length === 0" class="no-participants">
      No se encontraron participantes. <a routerLink="/participants/add">¡Agrega tu primer participante!</a>
    </p>
  `,
  styles: [`
    .participants-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    
    .add-btn {
      background-color: #28a745;
      color: white;
      padding: 10px 15px;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
      transition: background-color 0.3s ease;
    }
    
    .add-btn:hover {
      background-color: #218838;
    }
    
    .participants-list {
      display: grid;
      gap: 15px;
      margin-top: 20px;
    }
    
    .participant-card {
      background: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .participant-card h3 {
      color: #2c3e50;
      margin: 0 0 10px 0;
    }
    
    .participant-email {
      color: #007bff;
      margin: 5px 0;
    }
    
    .participant-phone {
      color: #6c757d;
      margin: 5px 0;
    }
    
    .loading { color: blue; font-style: italic; }
    .error { color: red; font-weight: bold; }
    .no-participants { text-align: center; color: #6c757d; margin-top: 40px; }
    .no-participants a { color: #007bff; text-decoration: none; }
    .no-participants a:hover { text-decoration: underline; }
  `]
})
export class ParticipantListComponent implements OnInit {
  participants: Participant[] = [];
  loading = true;
  error: string | null = null;

  constructor(private participantService: ParticipantService) {}

  ngOnInit() {
    console.log('ParticipantListComponent initialized!');
    this.loadParticipants();
  }

  loadParticipants() {
    this.loading = true;
    this.error = null;
    
    this.participantService.getParticipants().subscribe({
      next: (data) => {
        this.participants = data;
        this.loading = false;
        console.log('Participants loaded:', data);
      },
      error: (err) => {
        this.error = err.message || 'Failed to load participants';
        this.loading = false;
        console.error('Error loading participants:', err);
      }
    });
  }
}
