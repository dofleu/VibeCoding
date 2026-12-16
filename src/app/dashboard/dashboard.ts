import { Component } from '@angular/core';

interface ResultRow {
  description: string;
  date: string;
  project: string;
  details: string;
  credits: string;
}

interface UsageCard {
  icon: string;
  label: string;
  value: string;
  unit?: string;
  badge: string;
  note: string;
  status: string;
  tone: 'green' | 'purple' | 'blue';
  progress: number;
}

interface BillingPlan {
  code: string;
  name: string;
  badge: string;
  projects: string;
  credits: string;
  storage: string;
  description: string;
  popular?: boolean;
  dark?: boolean;
}

interface ProjectSummary {
  value: string;
  label: string;
  tone: 'default' | 'orange' | 'blue' | 'green';
}

interface ProjectRow {
  id: string;
  name: string;
  status: string;
  state: string;
  fileName: string;
  created: string;
  progress: number;
  kind: 'purple' | 'green' | 'blue' | 'orange';
  details: string;
  actions: string[];
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  protected searchTerm = '';
  protected filterOpen = false;
  protected exported = false;
  protected selectedPlan = 'BASIC';

  readonly results: ResultRow[] = [
    { description: 'Quotation', date: '4 days ago', project: 'Test_Scribe_Cnx', details: 'Lorem ipsum', credits: '-100' },
    { description: 'Quotation', date: '4 days ago', project: 'Test_Scribe_Cnx', details: 'Lorem ipsum', credits: '-100' },
  ];

  readonly usage: UsageCard[] = [
    { icon: '▣', label: 'Credits used this month', value: '2,345', badge: '100%', note: 'Eqv. 150.00 €', status: 'Active', tone: 'green', progress: 82 },
    { icon: '◎', label: 'Storage Growth', value: '78%', unit: 'CR', badge: '0.0%', note: '890 B used of 1 GB allowance', status: 'Ready', tone: 'purple', progress: 0 },
    { icon: '□', label: 'Most active project : MAJESTIC', value: '0', unit: 'CR', badge: '0.0%', note: 'Rollover: Yes', status: 'Zero Loss', tone: 'blue', progress: 0 },
  ];

  readonly projectSummary: ProjectSummary[] = [
    { value: '18', label: 'projects au total', tone: 'default' },
    { value: '3', label: 'action required', tone: 'orange' },
    { value: '1', label: 'processing in progress', tone: 'blue' },
    { value: '2', label: 'completed projects', tone: 'green' },
  ];

  readonly projectRows: ProjectRow[] = [
    {
      id: 'COBOL12CALC',
      name: 'Application Scribe :',
      status: 'Terminé',
      state: 'Expiré',
      fileName: 'cbl-app-89.cbl',
      created: '17/09/2026',
      progress: 100,
      kind: 'green',
      details: 'This application allows you to generate the documentation based on source code.',
      actions: ['Open Scribe documentation', 'Open RML application'],
    },
    {
      id: 'PG19CALC',
      name: 'Application Scribe :',
      status: 'Terminé',
      state: 'Expiré',
      fileName: 'CREDIQ95.jsp',
      created: '17/09/2026',
      progress: 100,
      kind: 'purple',
      details: 'This application allows you to generate the documentation based on source code.',
      actions: ['Open Scribe documentation', 'Open RML application'],
    },
    {
      id: 'PG16CALC',
      name: 'Application Scribe-Mainframe :',
      status: 'En cours',
      state: 'Action requise',
      fileName: 'cobol-app-89',
      created: '17/09/2026',
      progress: 50,
      kind: 'blue',
      details: 'This application allows you to generate the documentation based on source code.',
      actions: ['Open application RML', 'Open Scribe documentation'],
    },
    {
      id: 'PG16CALC',
      name: 'Application Scribe-Mainframe :',
      status: 'En cours',
      state: 'Expiré',
      fileName: 'BankNet9.jsp',
      created: '17/09/2026',
      progress: 50,
      kind: 'orange',
      details: 'This application allows you to generate the documentation based on source code.',
      actions: ['Open application RML', 'Open Scribe documentation'],
    },
  ];

  readonly billingPlans: BillingPlan[] = [
    { code: 'PACK // 01', name: 'BASIC', badge: 'FREE', projects: '3', credits: '1000 Credits', storage: '1GB Storage', description: 'Take your first steps with AI. Get immediate access to core features and discover what our agents can do.' },
    { code: 'PACK // 02', name: 'INITIAL', badge: 'MOST POPULAR', projects: '5', credits: '1,000 Credits', storage: '1Gb Storage', description: 'Scale up your output. Built for professionals who need steady usage, offering an expanded credit allowance and extra gigabytes for your data.', popular: true, dark: true },
    { code: 'PACK // 03', name: 'TEAM', badge: '5,40€ / YEAR', projects: '5', credits: '1000 Credits', storage: '1GB Storage', description: 'Take your first steps with AI. Get immediate access to core features and discover what our agents can do.' },
    { code: 'PACK // 04', name: 'PREMIUM', badge: 'CUSTOM PRICING', projects: 'Unlimited', credits: 'Unlimited Credits', storage: '1TB Storage', description: 'Take your first steps with AI. Get immediate access to core features and discover what our agents can do.' },
  ];

  protected toggleFilter(): void {
    this.filterOpen = !this.filterOpen;
  }

  protected choosePlan(plan: BillingPlan): void {
    this.selectedPlan = plan.name;
  }

  protected exportCsv(): void {
    const rows = [
      ['Description', 'Date', 'Project', 'Description', 'Credits'],
      ...this.results.map((row) => [row.description, row.date, row.project, row.details, row.credits]),
    ];
    const csv = rows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'recent-results.csv';
    link.click();
    URL.revokeObjectURL(link.href);
    this.exported = true;
  }
}
