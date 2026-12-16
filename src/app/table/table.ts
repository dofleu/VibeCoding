import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type LeadStatus = 'PRE-SALE' | 'CLOSED' | 'LOST' | 'CLOSING' | 'NEW';
type LeadPriority = 'HIGH' | 'MID' | 'LOW';

interface Lead {
  name: string;
  email: string;
  source: string;
  status: LeadStatus;
  size: string;
  interest: LeadPriority;
  probability: number;
  lastAction: string;
  trend: 'up' | 'down' | 'steady';
  selected: boolean;
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
  searchTerm = '';
  groupBy = false;
  activeView = 'List';

  readonly summary = [
    { label: 'New', value: '326', change: '+24%', tone: 'positive' },
    { label: 'Closed', value: '46', change: '-4%', tone: 'negative' },
    { label: 'Lost', value: '3', change: '', tone: 'neutral' },
    { label: 'Total closed', value: '$1,287,500', change: '+3%', tone: 'positive' },
  ];

  leads: Lead[] = [
    { name: 'Andy Shepard', email: 'a.shepard@gmail.com', source: 'ORGANIC', status: 'PRE-SALE', size: '$120,000', interest: 'MID', probability: 62, lastAction: 'Sep 12, 2024', trend: 'steady', selected: false },
    { name: 'Emily Thompson', email: 'a.shepard@gmail.com', source: 'SB2024 ↗', status: 'CLOSED', size: '$200,000', interest: 'HIGH', probability: 90, lastAction: 'Engage', trend: 'up', selected: true },
    { name: 'Michael Carter', email: 'a.shepard@gmail.com', source: 'SUMMER2 ↗', status: 'PRE-SALE', size: '$45,000', interest: 'LOW', probability: 28, lastAction: 'Sep 12, 2024', trend: 'down', selected: false },
    { name: 'David Anderson', email: 'a.shepard@gmail.com', source: 'DTJ25 ↗', status: 'PRE-SALE', size: '$80,000', interest: 'HIGH', probability: 76, lastAction: 'Sep 12, 2024', trend: 'up', selected: true },
    { name: 'Lily Hernandez', email: 'a.shepard@gmail.com', source: 'ORGANIC', status: 'LOST', size: '$110,000', interest: 'LOW', probability: 18, lastAction: 'Sep 12, 2024', trend: 'down', selected: true },
    { name: 'Christopher Wilson', email: 'a.shepard@gmail.com', source: 'SB2024 ↗', status: 'CLOSED', size: '$2,120,000', interest: 'MID', probability: 84, lastAction: 'Sep 12, 2024', trend: 'steady', selected: false },
    { name: 'Isabella Lopez', email: 'a.shepard@gmail.com', source: 'ORGANIC', status: 'CLOSING', size: '$20,000', interest: 'HIGH', probability: 68, lastAction: 'Sep 12, 2024', trend: 'up', selected: false },
    { name: 'Sophia Morgan', email: 'a.shepard@gmail.com', source: 'AFF20 ↗', status: 'NEW', size: '$95,000', interest: 'LOW', probability: 34, lastAction: 'Sep 11, 2024', trend: 'down', selected: true },
  ];

  get filteredLeads(): Lead[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.leads;
    return this.leads.filter((lead) =>
      `${lead.name} ${lead.email} ${lead.source} ${lead.status}`.toLowerCase().includes(term)
    );
  }

  toggleAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.leads.forEach((lead) => (lead.selected = checked));
  }

  toggleGroup() {
    this.groupBy = !this.groupBy;
  }
}
