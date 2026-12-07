import { Component, inject } from '@angular/core';
import { TicketManangement } from '../../../../services/ticket-manangement';

@Component({
  selector: 'app-dashboard-statistics',
  imports: [],
  templateUrl: './dashboard-statistics.html',
  styleUrl: './dashboard-statistics.scss',
})
export class DashboardStatistics {
  private _ticketManagement = inject(TicketManangement);
  readonly tickets = this._ticketManagement.tickets;
  readonly openTicketsCount = this._ticketManagement.openTicketsCount;
  readonly urgentTicketsCount = this._ticketManagement.urgentTicketsCount;
}
