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












  openAssignModal(unit: Unit): void {
    this._unitManagment.updateSelectedUnitForLease(unit);
  }






}
