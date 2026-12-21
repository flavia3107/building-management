import { Component, computed, inject } from '@angular/core';
import { TenantManagement } from '../../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { STATUS_CLASSES } from '../../../../shared/configs/constants-config';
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

  tenantTickets = computed(() =>
    this.tickets().filter(t => t.tenantId === this._tenantManagement.currentTenantId)
  );


  getPriorityBadgeClass(priority: TicketPriority): string {
    switch (priority) {
      case 'URGENT':
        return 'px-2 py-0.5 rounded text-xs font-bold bg-rose-100 text-rose-700';
      case 'HIGH':
        return 'px-2 py-0.5 rounded text-xs font-bold bg-orange-100 text-orange-700';
      case 'MEDIUM':
        return 'px-2 py-0.5 rounded text-xs font-bold bg-amber-100 text-amber-700';
      case 'LOW':
        return 'px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-600';
    }
  }
}
