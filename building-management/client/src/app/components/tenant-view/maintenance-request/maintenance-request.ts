import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Notification } from '../../../../services/notification/notification';
import { TenantManagement } from '../../../../services/tenant-management/tenant-management';
import { TicketManangement } from '../../../../services/ticket-management/ticket-manegement';
import { MaintenanceTicket, TicketPriority } from '../../../../shared/configs/models';

@Component({
  selector: 'app-maintenance-request',
  imports: [ReactiveFormsModule],
  templateUrl: './maintenance-request.html',
  styleUrl: './maintenance-request.scss',
})
export class MaintenanceRequest {
  private _fb = inject(FormBuilder);
  private _notification = inject(Notification)
  private _ticketManagement = inject(TicketManangement);
  private _tenantManagement = inject(TenantManagement);

  readonly tenantActiveUnit = input<any>();
  readonly tickets = this._ticketManagement.tickets;
  readonly mockPhotoAttached = signal(false);
  readonly ticketForm: FormGroup = this._fb.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    priority: ['MEDIUM', Validators.required],
    description: ['', [Validators.required, Validators.minLength(8)]]
  });

  public toggleMockPhotoAttachment(): void {
    this.mockPhotoAttached.update(v => !v);
  }

  public submitTenantTicket(): void {
    if (this.ticketForm.invalid) return;

    const { title, priority, description } = this.ticketForm.value;
    const activeUnit = this.tenantActiveUnit();

    const newTicket: MaintenanceTicket = {
      id: `t_${Date.now()}`,
      unitId: activeUnit ? activeUnit.id : 'u4',
      unitNumber: activeUnit ? activeUnit.unitNumber : '204',
      tenantId: this._tenantManagement.currentTenantId,
      tenantName: this._tenantManagement.currentTenantName,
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
}
