import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  product?: string;
}

export interface ContactResult {
  ok: boolean;
  message: string;
}

/**
 * Simulates integration with a messaging API (e.g. Formspree / EmailJS).
 * In production, replace `send` with an HttpClient POST to the chosen endpoint.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  send(payload: ContactPayload): Observable<ContactResult> {
    // Simulated network latency + success
    return of({ ok: true, message: 'Message delivered' }).pipe(delay(900));
  }
}
