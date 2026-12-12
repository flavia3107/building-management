import { Component, inject } from '@angular/core';
import { ModalManagment } from '../../../../services/modal/modal-managment';

@Component({
  selector: 'app-lease-details',
  imports: [],
  templateUrl: './lease-details.html',
  styleUrl: './lease-details.scss',
})
export class LeaseDetails {
  private _modalManagement = inject(ModalManagment);

  public closeModal() {
    this._modalManagement.updateShowLease(false);
  }
}
