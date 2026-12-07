import { Component, computed, input } from '@angular/core';
import { MaintenanceTicket } from '../../../../shared/models';

@Component({
  selector: 'app-dashboard-statistics',
  imports: [],
  templateUrl: './dashboard-statistics.html',
  styleUrl: './dashboard-statistics.scss',
})
export class DashboardStatistics {
  tickets = input.required<MaintenanceTicket[]>();
  urgentTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED' && t.priority === 'URGENT').length);

}
