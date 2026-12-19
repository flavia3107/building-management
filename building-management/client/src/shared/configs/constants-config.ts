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
