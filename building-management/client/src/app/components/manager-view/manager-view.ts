import { Component, inject, signal } from '@angular/core';
import { TicketManangement } from '../../../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../../../services/unit-management/unit-management';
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
  readonly managerTab = signal<'UNITS' | 'TICKETS'>('UNITS');

  public updateManagerTab(activeTab: 'UNITS' | 'TICKETS') {
    this.managerTab.set(activeTab);
  }
}
