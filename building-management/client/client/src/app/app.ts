import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketManangement } from '../services/ticket-manangement';
import { UnitManagement } from '../services/unit-management';
import { UserRole, Unit, MaintenanceTicket, TenantOption, TicketStatus, TicketPriority, UnitStatus } from '../shared/models';
import { ManagerView } from './components/manager-view/manager-view';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, ManagerView],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  private fb = new FormBuilder();
  private _ticketManagement = inject(TicketManangement);
  private _unitManager = inject(UnitManagement);
  readonly units = this._unitManager.units;
  readonly selectedUnitForLease = this._unitManager.selectedUnitForLease;
  readonly tickets = this._ticketManagement.tickets;
  readonly previewPhotoModal = this._ticketManagement.previewPhotoModal;

  // Active simulated role
  currentRole = signal<UserRole>('MANAGER');



  // Modals & UI feedback
  showLeasePdfModal = signal(false);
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


  public updateUnit(unit: Unit | null) {
    this._unitManager.updateSelectedUnitForLease(unit);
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

    this._unitManager.updateSelectedUnitForLease(null);
    this.triggerToast(`Lease assigned to ${tenant.name} for Unit ${targetUnit.unitNumber}`);
  }
}
