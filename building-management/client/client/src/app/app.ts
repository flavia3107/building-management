import { Component, computed, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserRole, Unit, MaintenanceTicket, TenantOption, TicketStatus, TicketPriority, UnitStatus } from '../shared/models';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  private fb = new FormBuilder();

  // Active simulated role
  currentRole = signal<UserRole>('MANAGER');
  managerTab = signal<'UNITS' | 'TICKETS'>('UNITS');

  // Filters
  unitSearch = signal('');
  unitStatusFilter = signal<string>('ALL');

  // Modals & UI feedback
  selectedUnitForLease = signal<Unit | null>(null);
  showLeasePdfModal = signal(false);
  previewPhotoModal = signal<MaintenanceTicket | null>(null);
  toastMessage = signal<string | null>(null);
  mockPhotoAttached = signal(false);

  // Logged-in Tenant Identity (for Tenant Portal view)
  readonly currentTenantId = 'usr_alex';
  readonly currentTenantName = 'Alex Rivera';

  // Candidate tenants for Assign Lease modal
  readonly availableTenants: TenantOption[] = [
    { id: 'usr_alex', name: 'Alex Rivera', email: 'alex.rivera@example.com' },
    { id: 'usr_maya', name: 'Maya Lin', email: 'maya.lin@example.com' },
    { id: 'usr_liam', name: 'Liam O’Connor', email: 'liam.oconnor@example.com' },
    { id: 'usr_priya', name: 'Priya Patel', email: 'priya.patel@example.com' }
  ];

  // Core Units State
  units = signal<Unit[]>([
    { id: 'u1', unitNumber: '101', floor: 1, monthlyRent: 1850, status: 'OCCUPIED', tenantId: 'usr_elena', tenantName: 'Elena Rostova', leaseStart: '2026-01-01', leaseEnd: '2026-12-31' },
    { id: 'u2', unitNumber: '102', floor: 1, monthlyRent: 1900, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u3', unitNumber: '201', floor: 2, monthlyRent: 2100, status: 'OCCUPIED', tenantId: 'usr_marcus', tenantName: 'Marcus Vance', leaseStart: '2026-03-01', leaseEnd: '2027-02-28' },
    { id: 'u4', unitNumber: '204', floor: 2, monthlyRent: 2150, status: 'OCCUPIED', tenantId: 'usr_alex', tenantName: 'Alex Rivera', leaseStart: '2026-02-01', leaseEnd: '2027-01-31' },
    { id: 'u5', unitNumber: '301', floor: 3, monthlyRent: 2400, status: 'MAINTENANCE', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u6', unitNumber: '302', floor: 3, monthlyRent: 2450, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null }
  ]);

  // Core Maintenance Tickets State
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

  // Reactive Forms
  assignLeaseForm: FormGroup = this.fb.group({
    tenantId: ['usr_maya', Validators.required],
    startDate: ['2026-12-15', Validators.required],
    endDate: ['2027-12-14', Validators.required]
  });

  ticketForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    priority: ['MEDIUM', Validators.required],
    description: ['', [Validators.required, Validators.minLength(8)]]
  });

  // Derived KPI Signals
  totalUnits = computed(() => this.units().length);
  occupiedCount = computed(() => this.units().filter(u => u.status === 'OCCUPIED').length);
  vacantCount = computed(() => this.units().filter(u => u.status === 'VACANT').length);
  occupancyRate = computed(() => Math.round((this.occupiedCount() / this.totalUnits()) * 100));
  monthlyRevenue = computed(() =>
    this.units()
      .filter(u => u.status === 'OCCUPIED')
      .reduce((sum, u) => sum + u.monthlyRent, 0)
  );
  openTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED').length);
  urgentTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED' && t.priority === 'URGENT').length);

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

  // Scoped Data for Logged-in Tenant (Alex Rivera)
  tenantActiveUnit = computed(() =>
    this.units().find((u) => u.tenantId === this.currentTenantId && u.status === 'OCCUPIED') || null
  );

  tenantTickets = computed(() =>
    this.tickets().filter(t => t.tenantId === this.currentTenantId)
  );

  setRole(role: UserRole): void {
    this.currentRole.set(role);
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.unitSearch.set(value);
  }

  openAssignModal(unit: Unit): void {
    this.selectedUnitForLease.set(unit);
  }

  confirmAssignLease(): void {
    const targetUnit = this.selectedUnitForLease();
    if (!targetUnit || this.assignLeaseForm.invalid) return;

    const { tenantId, startDate, endDate } = this.assignLeaseForm.value;
    const tenant = this.availableTenants.find((t: { id: any; }) => t.id === tenantId);
    if (!tenant) return;

    // Atomic state update simulating DB transaction (Lease insert + Unit OCCUPIED update)
    this.units.update(list =>
      list.map(u =>
        u.id === targetUnit.id
          ? {
            ...u,
            status: 'OCCUPIED',
            tenantId: tenant.id,
            tenantName: tenant.name,
            leaseStart: startDate,
            leaseEnd: endDate
          }
          : u
      )
    );

    this.selectedUnitForLease.set(null);
    this.triggerToast(`Lease assigned to ${tenant.name} for Unit ${targetUnit.unitNumber}`);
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
    this.triggerToast(`Lease terminated · Unit ${unit.unitNumber} is now VACANT`);
  }

  markUnitReady(unit: Unit): void {
    this.units.update(list =>
      list.map(u => (u.id === unit.id ? { ...u, status: 'VACANT' } : u))
    );
    this.triggerToast(`Unit ${unit.unitNumber} marked as VACANT and ready for leasing`);
  }

  updateTicketStatus(ticketId: string, event: Event): void {
    const newStatus = (event.target as HTMLSelectElement).value as TicketStatus;
    this.tickets.update(list =>
      list.map(t => (t.id === ticketId ? { ...t, status: newStatus } : t))
    );
    this.triggerToast(`Ticket status updated to ${newStatus}`);
  }

  toggleMockPhotoAttachment(): void {
    this.mockPhotoAttached.update(v => !v);
  }

  submitTenantTicket(): void {
    if (this.ticketForm.invalid) return;

    const { title, priority, description } = this.ticketForm.value;
    const activeUnit = this.tenantActiveUnit();

    const newTicket: MaintenanceTicket = {
      id: `t_${Date.now()}`,
      unitId: activeUnit ? activeUnit.id : 'u4',
      unitNumber: activeUnit ? activeUnit.unitNumber : '204',
      tenantId: this.currentTenantId,
      tenantName: this.currentTenantName,
      title,
      description,
      priority: priority as TicketPriority,
      status: 'OPEN',
      createdAt: 'Just now',
      hasPhoto: this.mockPhotoAttached(),
      photoLabel: this.mockPhotoAttached() ? 'issue_photo_204.jpg' : undefined
    };

    this.tickets.update(list => [newTicket, ...list]);
    this.ticketForm.reset({ title: '', priority: 'MEDIUM', description: '' });
    this.mockPhotoAttached.set(false);
    this.triggerToast('Maintenance request submitted! Switch to Manager View to triage it.');
  }

  private triggerToast(message: string): void {
    this.toastMessage.set(message);
    setTimeout(() => {
      if (this.toastMessage() === message) {
        this.toastMessage.set(null);
      }
    }, 3500);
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

  getTicketStatusPillClass(status: TicketStatus): string {
    switch (status) {
      case 'OPEN':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200';
      case 'IN_PROGRESS':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200';
      case 'RESOLVED':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
    }
  }
}
