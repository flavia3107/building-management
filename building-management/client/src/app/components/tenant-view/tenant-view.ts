import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalManagment } from '../../../services/modal/modal-managment';
import { Notification } from '../../../services/notification/notification';
import { TenantManagement } from '../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../../../services/unit-management/unit-management';
import { MaintenanceTicket, TicketPriority, TicketStatus } from '../../../shared/configs/models';
import { MaintenanceRequest } from './maintenance-request/maintenance-request';
import { MaintenanceTickets } from './maintenance-tickets/maintenance-tickets';

@Component({
  selector: 'app-tenant-view',
  imports: [ReactiveFormsModule, MaintenanceRequest, MaintenanceTickets],
  templateUrl: './tenant-view.html',
  styleUrl: './tenant-view.scss',
})
export class TenantView {
  private _notification = inject(Notification)
  private _unitManager = inject(UnitManagement);
  private _ticketManagement = inject(TicketManangement);
  private _modalManagement = inject(ModalManagment);
  private _tenantManagement = inject(TenantManagement);

  readonly tickets = this._ticketManagement.tickets;
  // Logged-in Tenant Identity (for Tenant Portal view)

  readonly units = this._unitManager.units;
  readonly toastMessage = this._notification.getMessage();
  readonly showLeasePdfModal = this._modalManagement.getShowLeasePdfModal();

  // Scoped Data for Logged-in Tenant (Alex Rivera)
  tenantActiveUnit = computed(() =>
    this.units().find((u) => u.tenantId === this._tenantManagement.currentTenantId && u.status === 'OCCUPIED') || null
  );









}
