import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ParticipantService } from '../services/participant.service';

interface Participant {
  participantId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
}

@Component({
  selector: 'app-add-participant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="add-participant-container">
      <h2>Agregar Nuevo Participante</h2>
      
      <form (ngSubmit)="onSubmit()" #participantForm="ngForm" class="participant-form">
        <div class="form-group">
          <label for="firstName">Nombre:</label>
          <input 
            type="text" 
            id="firstName" 
            name="firstName" 
            [(ngModel)]="participant.firstName" 
            required 
            class="form-control"
            placeholder="Ingresa el nombre">
        </div>

        <div class="form-group">
          <label for="lastName">Apellido:</label>
          <input 
            type="text" 
            id="lastName" 
            name="lastName" 
            [(ngModel)]="participant.lastName" 
            required 
            class="form-control"
            placeholder="Ingresa el apellido">
        </div>

        <div class="form-group">
          <label for="email">Correo Electrónico:</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            [(ngModel)]="participant.email" 
            required 
            email
            class="form-control"
            placeholder="Ingresa el correo electrónico">
        </div>

        <div class="form-group">
          <label for="phoneNumber">Número de Teléfono:</label>
          <input 
            type="tel" 
            id="phoneNumber" 
            name="phoneNumber" 
            [(ngModel)]="participant.phoneNumber" 
            required 
            class="form-control"
            placeholder="Ingresa el número de teléfono">
        </div>

        <div class="form-actions">
          <button type="submit" [disabled]="!participantForm.form.valid || loading" class="btn btn-primary">
            {{ loading ? 'Agregando...' : 'Agregar Participante' }}
          </button>
          <button type="button" (click)="goBack()" class="btn btn-secondary">
            Cancelar
          </button>
        </div>

        <div *ngIf="error" class="error-message">
          {{ error }}
        </div>

        <div *ngIf="success" class="success-message">
          ¡Participante agregado exitosamente!
        </div>
      </form>
    </div>
  `,
  styles: [`
    .add-participant-container {
      max-width: 600px;
      margin: 20px auto;
      padding: 20px;
      background: #f9f9f9;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .participant-form {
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
      background-color: #28a745;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #218838;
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
export class AddParticipantComponent {
  participant: Partial<Participant> = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  };

  loading = false;
  error: string | null = null;
  success = false;

  constructor(
    private participantService: ParticipantService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loading) return;

    this.loading = true;
    this.error = null;
    this.success = false;

    // Remove participantId from the object before sending
    const participantToCreate = { ...this.participant };
    delete participantToCreate.participantId;

    this.participantService.createParticipant(participantToCreate as Participant).subscribe({
      next: (createdParticipant) => {
        this.loading = false;
        this.success = true;
        console.log('Participant created:', createdParticipant);
        
        // Reset form
        this.participant = {
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: ''
        };

        // Redirect to participants list after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/participants']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.message || 'Failed to create participant';
        console.error('Error creating participant:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/participants']);
  }
}
