import { Component, inject } from '@angular/core';
import { Notification } from '../../../../services/notification/notification';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { MaintenanceTicket, TicketPriority, TicketStatus } from '../../../../shared/configs/models';

@Component({
  selector: 'app-tickets',
  imports: [],
  templateUrl: './tickets.html',
  styleUrl: './tickets.scss',
})
export class Tickets {
  private _ticketManangement = inject(TicketManangement);
  private _notification = inject(Notification);
  readonly tickets = this._ticketManangement.tickets;

  public updateTicket(ticket: MaintenanceTicket) {
    this._ticketManangement.updatePreviewPhoto(ticket)
  }

  public getTicketStatusSelectClass(status: TicketStatus): string {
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
    this._ticketManangement.tickets.update(list =>
      list.map(t => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    this._notification.triggerToast(`Ticket status updated to ${newStatus}`);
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
