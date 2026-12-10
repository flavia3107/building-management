import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class Notification {
  private _toastMessage = signal<string | null>(null);

  public getMessage() {
    return this._toastMessage;
  }

  public triggerToast(message: string): void {
    this._toastMessage.set(message);
    setTimeout(() => {
      if (this._toastMessage() === message) {
        this._toastMessage.set('');
      }
    }, 3500);
  }

}
