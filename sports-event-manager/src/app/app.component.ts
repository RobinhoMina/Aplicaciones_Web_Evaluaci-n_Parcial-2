import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1>🏟️ Gestor de Eventos Deportivos</h1>
    <p>¡La aplicación Angular está funcionando! 🎉</p>
    <p>¡Componente de aplicación cargado exitosamente!</p>
    <nav class="main-nav">
      <a routerLink="/events" class="nav-link">Eventos</a>
      <a routerLink="/events/add" class="nav-link add-link">+ Agregar Evento</a>
      <a routerLink="/participants" class="nav-link">Participantes</a>
      <a routerLink="/participants/add" class="nav-link add-link">+ Agregar Participante</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [`
    .main-nav {
      display: flex;
      gap: 15px;
      margin: 20px 0;
      flex-wrap: wrap;
    }
    
    .nav-link {
      padding: 10px 15px;
      text-decoration: none;
      border-radius: 5px;
      font-weight: bold;
      transition: all 0.3s ease;
    }
    
    .nav-link:not(.add-link) {
      background-color: #007bff;
      color: white;
    }
    
    .nav-link:not(.add-link):hover {
      background-color: #0056b3;
    }
    
    .add-link {
      background-color: #28a745;
      color: white;
    }
    
    .add-link:hover {
      background-color: #218838;
    }
    
    h1 { color: #2c3e50; }
    p { color: green; font-weight: bold; }
  `]
})
export class AppComponent implements OnInit {
  ngOnInit() {
    console.log('AppComponent initialized!');
  }
}
