import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Notification } from '../../../../services/notification/notification';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { PRIORITY_CLASSES, STATUS_CLASSES } from '../../../../shared/configs/constants-config';
import { MaintenanceTicket, TicketStatus } from '../../../../shared/configs/models';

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
  readonly priorityClasses = PRIORITY_CLASSES;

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
}
