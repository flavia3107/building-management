import { Component, inject } from "@angular/core";
import { Notification } from "../../../services/notification/notification";

@Component({
  selector: "app-notification-alert",
  templateUrl: "./notification-alert.html",
  styleUrl: "./notification-alert.scss",
})
export class NotificationAlert {
  private _notification = inject(Notification);
  message = this._notification.getMessage();
}
