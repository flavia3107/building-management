import { KeyValuePipe, NgClass } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../../../../services/unit-management/unit-management';
import { KPIs, KPI_ORDER } from '../../../../shared/configs/constants-config';

@Component({
  selector: 'app-dashboard-statistics',
  templateUrl: './dashboard-statistics.html',
  styleUrl: './dashboard-statistics.scss',
  imports: [KeyValuePipe, NgClass]
})
export class DashboardStatistics {
  private _ticketManagement = inject(TicketManangement);
  private _unitManagment = inject(UnitManagement);
  readonly tickets = this._ticketManagement.tickets;
  readonly openTicketsCount = this._ticketManagement.openTicketsCount;
  readonly urgentTicketsCount = this._ticketManagement.urgentTicketsCount;
  readonly monthlyRevenue = this._unitManagment.monthlyRevenue;
  readonly totalUnits = this._unitManagment.totalUnits;
  readonly occupiedCount = this._unitManagment.occupiedCount;
  readonly occupancyRate = this._unitManagment.occupancyRate;
  readonly vacantCount = this._unitManagment.vacantCount;
  readonly kpiConfig = KPIs;
  readonly order = KPI_ORDER;

  readonly kpi_values = computed(() => ({
    units: { value: this.totalUnits(), description: this.vacantCount() },
    rate: { value: `${this.occupancyRate()}%`, description: `${this.occupiedCount()} / ${this.totalUnits()}` },
    revenue: { value: 6000, description: '' },//RENT VALUE
    tickets: { value: this.openTicketsCount(), description: this.urgentTicketsCount() }
  }));
}
