import { Component, computed, inject, signal } from '@angular/core';
import { TicketManangement } from '../../../services/ticket-manangement';
import { UnitManagement } from '../../../services/unit-management';
import { MaintenanceTicket, TicketPriority, TicketStatus, Unit, UnitStatus } from '../../../shared/models';
import { DashboardStatistics } from './dashboard-statistics/dashboard-statistics';

@Component({
  selector: 'app-manager-view',
  imports: [DashboardStatistics],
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
  selectedUnitForLease = signal<Unit | null>(null);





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

  markUnitReady(unit: Unit): void {
    this.units.update(list =>
      list.map(u => (u.id === unit.id ? { ...u, status: 'VACANT' } : u))
    );
    // this.triggerToast(`Unit ${unit.unitNumber} marked as VACANT and ready for leasing`);
  }

  terminateLease(unit: Unit): void {
    this.units.update(list =>
      list.map(u =>
        u.id === unit.id
          ? {
            ...u,
            status: 'VACANT',
            tenantId: null,
            tenantName: null,
            leaseStart: null,
            leaseEnd: null
          }
          : u
      )
    );
    // this.triggerToast(`Lease terminated · Unit ${unit.unitNumber} is now VACANT`);
  }

  openAssignModal(unit: Unit): void {
    this.selectedUnitForLease.set(unit);
  }

  getUnitStatusBadgeClass(status: UnitStatus): string {
    switch (status) {
      case 'OCCUPIED':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'VACANT':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200';
      case 'MAINTENANCE':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200';
    }
  }

  // Filters
  unitSearch = signal('');
  unitStatusFilter = signal<string>('ALL');
  // Filtered Units for Directory
  filteredUnits = computed(() => {
    const query = this.unitSearch().toLowerCase().trim();
    const statusFilter = this.unitStatusFilter();

    return this.units().filter(unit => {
      const matchesStatus = statusFilter === 'ALL' || unit.status === statusFilter;
      const matchesQuery =
        !query ||
        unit.unitNumber.toLowerCase().includes(query) ||
        (unit.tenantName && unit.tenantName.toLowerCase().includes(query));
      return matchesStatus && matchesQuery;
    });
  });


  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.unitSearch.set(value);
  }

  confirmAssignLease(): void {
    // const targetUnit = this.selectedUnitForLease();
    // if (!targetUnit || this.assignLeaseForm.invalid) return;

    // const { tenantId, startDate, endDate } = this.assignLeaseForm.value;
    // const tenant = this.availableTenants.find((t: { id: any; }) => t.id === tenantId);
    // if (!tenant) return;

    // // Atomic state update simulating DB transaction (Lease insert + Unit OCCUPIED update)
    // this.units.update(list =>
    //   list.map(u =>
    //     u.id === targetUnit.id
    //       ? {
    //         ...u,
    //         status: 'OCCUPIED',
    //         tenantId: tenant.id,
    //         tenantName: tenant.name,
    //         leaseStart: startDate,
    //         leaseEnd: endDate
    //       }
    //       : u
    //   )
    // );

    // this.selectedUnitForLease.set(null);
    // this.triggerToast(`Lease assigned to ${tenant.name} for Unit ${targetUnit.unitNumber}`);
  }
}
