import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Authentication } from '../services/authentication';
import { Notification } from '../services/notification';
import { TicketManangement } from '../services/ticket-manangement';
import { UnitManagement } from '../services/unit-management';
import { NotificationAlert } from '../shared/features/notification-alert/notification-alert';
import { MaintenanceTicket, TicketStatus, TicketPriority } from '../shared/models';
import { AssignLease } from './components/manager-view/assign-lease/assign-lease';
import { ManagerView } from './components/manager-view/manager-view';
import { NavigationBar } from './components/navigation-bar/navigation-bar';
import { TenantView } from './components/tenant-view/tenant-view';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, ManagerView, AssignLease, NavigationBar, NotificationAlert, TenantView],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  private _ticketManagement = inject(TicketManangement);
  private _unitManager = inject(UnitManagement);
  private _auth = inject(Authentication);
  private _notification = inject(Notification)

  readonly selectedUnitForLease = this._unitManager.selectedUnitForLease;
  readonly previewPhotoModal = this._ticketManagement.previewPhotoModal;
  readonly currentRole = this._auth.currentRole;
  readonly toastMessage = this._notification.getMessage();

  // Modals & UI feedback
  showLeasePdfModal = signal(false);



















}
