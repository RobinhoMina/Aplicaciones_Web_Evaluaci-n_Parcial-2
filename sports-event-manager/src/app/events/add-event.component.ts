import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EventService } from '../services/event.service';

interface Event {
  eventId: number;
  name: string;
  date: string;
  location: string;
  description: string;
}

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="add-event-container">
      <h2>Agregar Nuevo Evento</h2>
      
      <form (ngSubmit)="onSubmit()" #eventForm="ngForm" class="event-form">
        <div class="form-group">
          <label for="name">Nombre del Evento:</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            [(ngModel)]="event.name" 
            required 
            class="form-control"
            placeholder="Ingresa el nombre del evento">
        </div>

        <div class="form-group">
          <label for="date">Fecha del Evento:</label>
          <input 
            type="date" 
            id="date" 
            name="date" 
            [(ngModel)]="event.date" 
            required 
            class="form-control">
        </div>

        <div class="form-group">
          <label for="location">Ubicación:</label>
          <input 
            type="text" 
            id="location" 
            name="location" 
            [(ngModel)]="event.location" 
            required 
            class="form-control"
            placeholder="Ingresa la ubicación del evento">
        </div>

        <div class="form-group">
          <label for="description">Descripción:</label>
          <textarea 
            id="description" 
            name="description" 
            [(ngModel)]="event.description" 
            required 
            class="form-control"
            rows="4"
            placeholder="Ingresa la descripción del evento"></textarea>
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="!eventForm.form.valid || loading" class="btn btn-primary">
            {{ loading ? 'Agregando...' : 'Agregar Evento' }}
          </button>
          <button type="button" (click)="goBack()" class="btn btn-secondary">
            Cancelar
          </button>
        </div>

        <div *ngIf="error" class="error-message">
          {{ error }}
        </div>

        <div *ngIf="success" class="success-message">
          ¡Evento agregado exitosamente!
        </div>
      </form>
    </div>
  `,
  styles: [`
    .add-event-container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
      background: #f9f9f9;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .event-form {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .form-group {
      display: flex;
      flex-direction: column;
    }

    .form-group label {
      font-weight: bold;
      margin-bottom: 5px;
      color: #333;
    }

    .form-control {
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.25);
    }

    .form-actions {
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: bold;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-primary:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #545b62;
    }

    .error-message {
      color: #dc3545;
      background-color: #f8d7da;
      border: 1px solid #f5c6cb;
      padding: 10px;
      border-radius: 4px;
      margin-top: 10px;
    }

    .success-message {
      color: #155724;
      background-color: #d4edda;
      border: 1px solid #c3e6cb;
      padding: 10px;
      border-radius: 4px;
      margin-top: 10px;
    }

    h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      text-align: center;
    }
  `]
})
export class AddEventComponent {
  event: Partial<Event> = {
    name: '',
    date: '',
    location: '',
    description: ''
  };

  loading = false;
  error: string | null = null;
  success = false;

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loading) return;

    this.loading = true;
    this.error = null;
    this.success = false;

    // Remove eventId from the object before sending
    const eventToCreate = { ...this.event };
    delete eventToCreate.eventId;

    this.eventService.createEvent(eventToCreate as Event).subscribe({
      next: (createdEvent) => {
        this.loading = false;
        this.success = true;
        console.log('Event created:', createdEvent);
        
        // Reset form
        this.event = {
          name: '',
          date: '',
          location: '',
          description: ''
        };

        // Redirect to events list after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/events']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.message || 'Failed to create event';
        console.error('Error creating event:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/events']);
  }
}
