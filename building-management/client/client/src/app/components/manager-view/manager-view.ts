import { Component, computed, signal } from '@angular/core';
import { MaintenanceTicket, TicketPriority, TicketStatus, Unit, UnitStatus } from '../../../shared/models';
import { DashboardStatistics } from './dashboard-statistics/dashboard-statistics';

@Component({
  selector: 'app-manager-view',
  imports: [DashboardStatistics],
  templateUrl: './manager-view.html',
  styleUrl: './manager-view.scss',
})
export class ManagerView {
  previewPhotoModal = signal<MaintenanceTicket | null>(null);
  // Core Maintenance Tickets State
  managerTab = signal<'UNITS' | 'TICKETS'>('UNITS');
  selectedUnitForLease = signal<Unit | null>(null);
  openTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED').length);

  tickets = signal<MaintenanceTicket[]>([
    {
      id: 't1',
      unitId: 'u4',
      unitNumber: '204',
      tenantId: 'usr_alex',
      tenantName: 'Alex Rivera',
      title: 'HVAC Thermostat Not Holding Temperature',
      description: 'Living room smart thermostat resets to 64°F every few hours despite schedule settings.',
      priority: 'MEDIUM',
      status: 'IN_PROGRESS',
      createdAt: '2 days ago',
      hasPhoto: true,
      photoLabel: 'thermostat_display.jpg'
    },
    {
      id: 't2',
      unitId: 'u1',
      unitNumber: '101',
      tenantId: 'usr_elena',
      tenantName: 'Elena Rostova',
      title: 'Water Leak Under Kitchen Sink',
      description: 'Steady drip coming from the P-trap pipe whenever the dishwasher drains.',
      priority: 'URGENT',
      status: 'OPEN',
      createdAt: '3 hours ago',
      hasPhoto: true,
      photoLabel: 'under_sink_leak.jpg'
    },
    {
      id: 't3',
      unitId: 'u3',
      unitNumber: '201',
      tenantId: 'usr_marcus',
      tenantName: 'Marcus Vance',
      title: 'Balcony Sliding Door Lock Sticking',
      description: 'Latch requires heavy force to engage properly.',
      priority: 'LOW',
      status: 'RESOLVED',
      createdAt: '1 week ago',
      hasPhoto: false
    }
  ]);

  // Core Units State
  units = signal<Unit[]>([
    { id: 'u1', unitNumber: '101', floor: 1, monthlyRent: 1850, status: 'OCCUPIED', tenantId: 'usr_elena', tenantName: 'Elena Rostova', leaseStart: '2026-01-01', leaseEnd: '2026-12-31' },
    { id: 'u2', unitNumber: '102', floor: 1, monthlyRent: 1900, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u3', unitNumber: '201', floor: 2, monthlyRent: 2100, status: 'OCCUPIED', tenantId: 'usr_marcus', tenantName: 'Marcus Vance', leaseStart: '2026-03-01', leaseEnd: '2027-02-28' },
    { id: 'u4', unitNumber: '204', floor: 2, monthlyRent: 2150, status: 'OCCUPIED', tenantId: 'usr_alex', tenantName: 'Alex Rivera', leaseStart: '2026-02-01', leaseEnd: '2027-01-31' },
    { id: 'u5', unitNumber: '301', floor: 3, monthlyRent: 2400, status: 'MAINTENANCE', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u6', unitNumber: '302', floor: 3, monthlyRent: 2450, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null }
  ]);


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
    this.tickets.update(list =>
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

}
