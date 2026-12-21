import { Component, computed, inject } from '@angular/core';
import { TenantManagement } from '../../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { PRIORITY_CLASSES, STATUS_CLASSES } from '../../../../shared/configs/constants-config';
import { TicketPriority, TicketStatus } from '../../../../shared/configs/models';

@Component({
  selector: 'app-maintenance-tickets',
  templateUrl: './maintenance-tickets.html',
  styleUrl: './maintenance-tickets.scss',
})
export class MaintenanceTickets {
  private _ticketManagement = inject(TicketManangement);
  private _tenantManagement = inject(TenantManagement);

  readonly tickets = this._ticketManagement.tickets;
  readonly statusClass = STATUS_CLASSES;
  readonly priorityClass = PRIORITY_CLASSES;

  tenantTickets = computed(() =>
    this.tickets().filter(t => t.tenantId === this._tenantManagement.currentTenantId)
  );
}
