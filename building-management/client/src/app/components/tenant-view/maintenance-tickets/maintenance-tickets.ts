import { Component, computed, inject } from '@angular/core';
import { TenantManagement } from '../../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { TicketPriority, TicketStatus } from '../../../../shared/configs/models';

@Component({
  selector: 'app-maintenance-tickets',
  imports: [],
  templateUrl: './maintenance-tickets.html',
  styleUrl: './maintenance-tickets.scss',
})
export class MaintenanceTickets {
  private _ticketManagement = inject(TicketManangement);
  private _tenantManagement = inject(TenantManagement);

  readonly tickets = this._ticketManagement.tickets;

  tenantTickets = computed(() =>
    this.tickets().filter(t => t.tenantId === this._tenantManagement.currentTenantId)
  );

  getTicketStatusPillClass(status: TicketStatus): string {
    switch (status) {
      case 'OPEN':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200';
      case 'IN_PROGRESS':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200';
      case 'RESOLVED':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
    }
  }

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
