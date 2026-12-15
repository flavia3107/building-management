import { Component, computed, inject } from '@angular/core';
import { ModalManagment } from '../../../services/modal/modal-managment';
import { Notification } from '../../../services/notification/notification';
import { TenantManagement } from '../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../../../services/unit-management/unit-management';
import { ActiveLeaseDetails } from './active-lease-details/active-lease-details';
import { MaintenanceRequest } from './maintenance-request/maintenance-request';
import { MaintenanceTickets } from './maintenance-tickets/maintenance-tickets';

@Component({
  selector: 'app-tenant-view',
  imports: [MaintenanceRequest, MaintenanceTickets, ActiveLeaseDetails],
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
  readonly units = this._unitManager.units;
  readonly toastMessage = this._notification.getMessage();
  readonly showLeasePdfModal = this._modalManagement.getShowLeasePdfModal();

  tenantActiveUnit = computed(() =>
    this.units().find((u) => u.tenantId === this._tenantManagement.currentTenantId && u.status === 'OCCUPIED') || null
  );
}
