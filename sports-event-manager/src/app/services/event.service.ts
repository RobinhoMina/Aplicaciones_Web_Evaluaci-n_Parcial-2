import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Event {
  eventId: number;
  name: string;
  date: string;
  location: string;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class EventService {
  private apiUrl = 'https://localhost:5001/api/events';

  constructor(private http: HttpClient) {}

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.apiUrl);
  }

  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }
}
