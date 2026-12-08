import { Component, computed, inject, signal } from '@angular/core';
import { TicketManangement } from '../../../services/ticket-manangement';
import { UnitManagement } from '../../../services/unit-management';
import { MaintenanceTicket, TicketPriority, TicketStatus, Unit, UnitStatus } from '../../../shared/models';
import { DashboardStatistics } from './dashboard-statistics/dashboard-statistics';
import { Tickets } from './tickets/tickets';
import { UnitsDirectory } from './units-directory/units-directory';

@Component({
  selector: 'app-manager-view',
  imports: [DashboardStatistics, UnitsDirectory, Tickets],
  templateUrl: './manager-view.html',
  styleUrl: './manager-view.scss',
})
export class ManagerView {
  private _ticketManagement = inject(TicketManangement);
  private _unitManagment = inject(UnitManagement);

  readonly tickets = this._ticketManagement.tickets;
  readonly openTicketsCount = this._ticketManagement.openTicketsCount;
  readonly units = this._unitManagment.units;

  previewPhotoModal = signal<MaintenanceTicket | null>(null);
  // Core Maintenance Tickets State
  managerTab = signal<'UNITS' | 'TICKETS'>('UNITS');





  getTicketStatusSelectClass(status: TicketStatus): string {
    switch (status) {
      case 'OPEN':
        return 'text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-rose-200 bg-rose-50 text-rose-700 focus:outline-none cursor-pointer';
      case 'IN_PROGRESS':
        return 'text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-amber-200 bg-amber-50 text-amber-700 focus:outline-none cursor-pointer';
      case 'RESOLVED':
        return 'text-xs font-semibold rounded-lg px-2.5 py-1.5 border border-emerald-200 bg-emerald-50 text-emerald-700 focus:outline-none cursor-pointer';
    }
  }

  updateTicketStatus(ticketId: string, event: Event): void {
    const newStatus = (event.target as HTMLSelectElement).value as TicketStatus;
    this._ticketManagement.tickets.update(list =>
      list.map(t => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    // this.triggerToast(`Ticket status updated to ${newStatus}`);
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




  openAssignModal(unit: Unit): void {
    this._unitManagment.updateSelectedUnitForLease(unit);
  }






}
