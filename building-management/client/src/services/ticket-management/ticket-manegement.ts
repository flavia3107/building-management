import { computed, Injectable, signal } from '@angular/core';
import { DUMMY_MAINTENANCE_DATA } from '../../shared/configs/constants-config';
import { MaintenanceTicket } from '../../shared/configs/models';

@Injectable({
  providedIn: 'root',
})
export class TicketManangement {
  readonly previewPhotoModal = signal<MaintenanceTicket | null>(null);
  readonly tickets = signal<MaintenanceTicket[]>(DUMMY_MAINTENANCE_DATA);
  readonly openTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED').length);
  readonly urgentTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED' && t.priority === 'URGENT').length);

  public updatePreviewPhoto(ticket: MaintenanceTicket | null) {
    this.previewPhotoModal.set(ticket);
  }
}
