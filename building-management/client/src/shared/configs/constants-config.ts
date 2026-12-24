import { MaintenanceTicket, TenantOption, Unit } from "./models";

export const KPI_ORDER: ('units' | 'rate' | 'revenue' | 'tickets')[] = [
	'units',
	'rate',
	'revenue',
	'tickets',
];

export const KPIs: { [key: string]: any } = {
	units: {
		label: "Total Units",
		icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
		textColor: "text-slate-500",
		extraDescription: "vacant",
		iconColors: 'bg-slate-100 text-slate-600'
	},
	rate: {
		label: "Occupancy Rate",
		icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
		textColor: "text-emerald-600",
		extraDescription: "occupied",
		iconColors: 'bg-emerald-50 text-emerald-600'

	},
	revenue: {
		label: "Monthly Revenue",
		icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
		textColor: "text-slate-500",
		extraDescription: "/ month",
		iconColors: 'bg-indigo-50 text-indigo-600'
	},
	tickets: {
		label: "Open Tickets",
		icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
		textColor: "text-amber-700",
		extraDescription: "urgent",
		iconColors: 'bg-amber-50 text-amber-600'
	}
}

export const STATUS_CLASSES = {
	'OPEN': 'border-rose-200 bg-rose-50 text-rose-700 ',
	'IN_PROGRESS': 'border-amber-200 bg-amber-50 text-amber-700 ',
	'RESOLVED': 'border-emerald-200 bg-emerald-50 text-emerald-700 '
};

export const PRIORITY_CLASSES = {
	'URGENT': 'bg-rose-100 text-rose-700',
	'HIGH': 'bg-orange-100 text-orange-700',
	'MEDIUM': 'bg-amber-100 text-amber-700',
	'LOW': 'bg-slate-100 text-slate-600',
}

export const UNIT_STATUS_CLASSES = {
	'OCCUPIED': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
	'VACANT': 'bg-indigo-50 text-indigo-700 border border-indigo-200',
	'MAINTENANCE': 'bg-amber-50 text-amber-700 border border-amber-200',
}

export const DUMMY_UNIT_DATA: Unit[] = [
	{ id: 'u1', unitNumber: '101', floor: 1, monthlyRent: 1850, status: 'OCCUPIED', tenantId: 'usr_elena', tenantName: 'Elena Rostova', leaseStart: '2026-01-01', leaseEnd: '2026-12-31' },
	{ id: 'u2', unitNumber: '102', floor: 1, monthlyRent: 1900, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
	{ id: 'u3', unitNumber: '201', floor: 2, monthlyRent: 2100, status: 'OCCUPIED', tenantId: 'usr_marcus', tenantName: 'Marcus Vance', leaseStart: '2026-03-01', leaseEnd: '2027-02-28' },
	{ id: 'u4', unitNumber: '204', floor: 2, monthlyRent: 2150, status: 'OCCUPIED', tenantId: 'usr_alex', tenantName: 'Alex Rivera', leaseStart: '2026-02-01', leaseEnd: '2027-01-31' },
	{ id: 'u5', unitNumber: '301', floor: 3, monthlyRent: 2400, status: 'MAINTENANCE', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
	{ id: 'u6', unitNumber: '302', floor: 3, monthlyRent: 2450, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null }
]

export const DUMMY_MAINTENANCE_DATA: MaintenanceTicket[] = [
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
];

export const DUMMY_TENANT_DATA = [
	{ id: 'usr_alex', name: 'Alex Rivera', email: 'alex.rivera@example.com' },
	{ id: 'usr_maya', name: 'Maya Lin', email: 'maya.lin@example.com' },
	{ id: 'usr_liam', name: 'Liam O’Connor', email: 'liam.oconnor@example.com' },
	{ id: 'usr_priya', name: 'Priya Patel', email: 'priya.patel@example.com' }
]