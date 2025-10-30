import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
  message: string;
  type?: 'success' | 'danger' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notification$ = new BehaviorSubject<Notification | null>(null);

  getNotification(): Observable<Notification | null> {
    return this.notification$.asObservable();
  }

  show(message: string, type: Notification['type'] = 'success', timeout = 3000) {
    this.notification$.next({ message, type });
    if (timeout > 0) {
      setTimeout(() => this.clear(), timeout);
    }
  }

  clear() {
    this.notification$.next(null);
  }
}
