import { computed, Injectable, signal } from '@angular/core';
import { MaintenanceTicket } from '../../shared/configs/models';

@Injectable({
  providedIn: 'root',
})
export class TicketManangement {
  previewPhotoModal = signal<MaintenanceTicket | null>(null);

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
  openTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED').length);
  urgentTicketsCount = computed(() => this.tickets().filter(t => t.status !== 'RESOLVED' && t.priority === 'URGENT').length);


  public updatePreviewPhoto(ticket: MaintenanceTicket | null) {
    this.previewPhotoModal.set(ticket);
  }
}
