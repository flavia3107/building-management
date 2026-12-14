import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalManagment } from '../../../services/modal/modal-managment';
import { Notification } from '../../../services/notification/notification';
import { TicketManangement } from '../../../services/ticket-management/ticket-manegement';
import { UnitManagement } from '../../../services/unit-management/unit-management';
import { MaintenanceTicket, TicketPriority, TicketStatus } from '../../../shared/configs/models';
import { MaintenanceRequest } from './maintenance-request/maintenance-request';

@Component({
  selector: 'app-tenant-view',
  imports: [ReactiveFormsModule, MaintenanceRequest],
  templateUrl: './tenant-view.html',
  styleUrl: './tenant-view.scss',
})
export class TenantView {
  private _notification = inject(Notification)
  private _fb = inject(FormBuilder);
  private _unitManager = inject(UnitManagement);
  private _ticketManagement = inject(TicketManangement);
  private _modalManagement = inject(ModalManagment);

  readonly tickets = this._ticketManagement.tickets;
  // Logged-in Tenant Identity (for Tenant Portal view)
  readonly currentTenantId = 'usr_alex';
  readonly currentTenantName = 'Alex Rivera';
  readonly units = this._unitManager.units;
  readonly toastMessage = this._notification.getMessage();
  readonly showLeasePdfModal = this._modalManagement.getShowLeasePdfModal();

  mockPhotoAttached = signal(false);
  // Scoped Data for Logged-in Tenant (Alex Rivera)
  tenantActiveUnit = computed(() =>
    this.units().find((u) => u.tenantId === this.currentTenantId && u.status === 'OCCUPIED') || null
  );
  tenantTickets = computed(() =>
    this.tickets().filter(t => t.tenantId === this.currentTenantId)
  );

  ticketForm: FormGroup = this._fb.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    priority: ['MEDIUM', Validators.required],
    description: ['', [Validators.required, Validators.minLength(8)]]
  });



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
    this._notification.triggerToast('Maintenance request submitted! Switch to Manager View to triage it.');
  }

  toggleMockPhotoAttachment(): void {
    this.mockPhotoAttached.update(v => !v);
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

}
