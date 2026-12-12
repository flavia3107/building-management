import { Component, inject } from '@angular/core';
import { Authentication } from '../services/authentication/authentication';
import { ModalManagment } from '../services/modal/modal-managment';
import { Notification } from '../services/notification/notification';
import { TicketManangement } from '../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../services/unit-management/unit-management';
import { NotificationAlert } from '../shared/features/notification-alert/notification-alert';
import { PreviewPhotoModal } from '../shared/features/preview-photo-modal/preview-photo-modal';
import { AssignLease } from './components/manager-view/assign-lease/assign-lease';
import { ManagerView } from './components/manager-view/manager-view';
import { NavigationBar } from './components/navigation-bar/navigation-bar';
import { LeaseDetails } from './components/tenant-view/lease-details/lease-details';
import { TenantView } from './components/tenant-view/tenant-view';

@Component({
  selector: 'app-root',
  imports: [ManagerView, AssignLease, NavigationBar, NotificationAlert, TenantView, LeaseDetails, PreviewPhotoModal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  private _ticketManagement = inject(TicketManangement);
  private _unitManager = inject(UnitManagement);
  private _auth = inject(Authentication);
  private _notification = inject(Notification)
  private _modalManagement = inject(ModalManagment);

  readonly selectedUnitForLease = this._unitManager.selectedUnitForLease;
  readonly previewPhotoModal = this._ticketManagement.previewPhotoModal;
  readonly currentRole = this._auth.currentRole;
  readonly toastMessage = this._notification.getMessage();
  readonly showLeasePdfModal = this._modalManagement.getShowLeasePdfModal();
}
