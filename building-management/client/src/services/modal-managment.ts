import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class ModalManagment {
  private _showLeasePdfModal = signal(false);

  public getShowLeasePdfModal() {
    return this._showLeasePdfModal;
  }

  public updateShowLease(show: boolean) {
    this._showLeasePdfModal.set(show);
  }
}
