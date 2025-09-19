import { Routes } from '@angular/router';
import { EventListComponent } from './events/event-list.component';
import { ParticipantListComponent } from './participants/participant-list.component';
import { AddEventComponent } from './events/add-event.component';
import { AddParticipantComponent } from './participants/add-participant.component';

export const routes: Routes = [
  { path: 'events', component: EventListComponent },
  { path: 'events/add', component: AddEventComponent },
  { path: 'participants', component: ParticipantListComponent },
  { path: 'participants/add', component: AddParticipantComponent },
  { path: '', redirectTo: 'events', pathMatch: 'full' }
];
