export type UserRole = 'MANAGER' | 'TENANT';
export type UnitStatus = 'OCCUPIED' | 'VACANT' | 'MAINTENANCE';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';

export interface Unit {
	id: string;
	unitNumber: string;
	floor: number;
	monthlyRent: number;
	status: UnitStatus;
	tenantId: string | null;
	tenantName: string | null;
	leaseStart: string | null;
	leaseEnd: string | null;
}

export interface MaintenanceTicket {
	id: string;
	unitId: string;
	unitNumber: string;
	tenantId: string;
	tenantName: string;
	title: string;
	description: string;
	priority: TicketPriority;
	status: TicketStatus;
	createdAt: string;
	hasPhoto: boolean;
	photoLabel?: string;
}

export interface TenantOption {
	id: string;
	name: string;
	email: string;
}
