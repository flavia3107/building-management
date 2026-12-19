import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Notification } from '../../../../services/notification/notification';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { STATUS_CLASSES } from '../../../../shared/configs/constants-config';
import { MaintenanceTicket, TicketPriority, TicketStatus } from '../../../../shared/configs/models';

@Component({
  selector: 'app-tickets',
  templateUrl: './tickets.html',
  styleUrl: './tickets.scss',
  imports: [NgClass]
})
export class Tickets {
  private _ticketManangement = inject(TicketManangement);
  private _notification = inject(Notification);
  readonly tickets = this._ticketManangement.tickets;
  readonly classes = STATUS_CLASSES;

  public updateTicket(ticket: MaintenanceTicket) {
    this._ticketManangement.updatePreviewPhoto(ticket)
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
