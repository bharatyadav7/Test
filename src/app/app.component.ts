import { Component } from '@angular/core';
import { NotificationService, Notification } from './services/notification.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  notification$: Observable<Notification | null>;
  constructor(private notif: NotificationService) {
    this.notification$ = this.notif.getNotification();
  }
}
