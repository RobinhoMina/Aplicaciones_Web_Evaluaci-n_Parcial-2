import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService } from '../services/event.service';

interface Event {
  eventId: number;
  name: string;
  date: string;
  location: string;
  description: string;
}

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="events-header">
      <h2>Eventos</h2>
      <a routerLink="/events/add" class="add-btn">+ Agregar Nuevo Evento</a>
    </div>
    
    <div *ngIf="loading" class="loading">Cargando eventos...</div>
    <div *ngIf="error" class="error">Error al cargar eventos: {{ error }}</div>
    
    <div *ngIf="!loading && !error && events.length > 0" class="events-list">
      <div *ngFor="let event of events" class="event-card">
        <h3>{{ event.name }}</h3>
        <p class="event-date">{{ event.date | date:'fullDate' }}</p>
        <p class="event-location">📍 {{ event.location }}</p>
        <p class="event-description">{{ event.description }}</p>
      </div>
    </div>
    
    <p *ngIf="!loading && !error && events.length === 0" class="no-events">
      No se encontraron eventos. <a routerLink="/events/add">¡Agrega tu primer evento!</a>
    </p>
  `,
  styles: [`
    .events-header {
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
    
    .events-list {
      display: grid;
      gap: 15px;
      margin-top: 20px;
    }
    
    .event-card {
      background: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .event-card h3 {
      color: #2c3e50;
      margin: 0 0 10px 0;
    }
    
    .event-date {
      color: #6c757d;
      font-weight: bold;
      margin: 5px 0;
    }
    
    .event-location {
      color: #007bff;
      margin: 5px 0;
    }
    
    .event-description {
      color: #495057;
      margin: 10px 0 0 0;
      line-height: 1.5;
    }
    
    .loading { color: blue; font-style: italic; }
    .error { color: red; font-weight: bold; }
    .no-events { text-align: center; color: #6c757d; margin-top: 40px; }
    .no-events a { color: #007bff; text-decoration: none; }
    .no-events a:hover { text-decoration: underline; }
  `]
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  loading = true;
  error: string | null = null;

  constructor(private eventService: EventService) {}

  ngOnInit() {
    console.log('EventListComponent initialized!');
    this.loadEvents();
  }

  loadEvents() {
    this.loading = true;
    this.error = null;
    
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.loading = false;
        console.log('Events loaded:', data);
      },
      error: (err) => {
        this.error = err.message || 'Failed to load events';
        this.loading = false;
        console.error('Error loading events:', err);
      }
    });
  }
}
