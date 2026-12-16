import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Metric {
  value: string;
  label: string;
  tone: 'dark' | 'light' | 'orange';
}

@Component({
  selector: 'app-number',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number.html',
  styleUrl: './number.css',
})
export class Number {
  readonly metrics: Metric[] = [
    { value: '120+', label: 'Projects successfully delivered', tone: 'dark' },
    { value: '50+', label: 'Happy clients worldwide', tone: 'light' },
    { value: '3y+', label: 'Hands-on industry experience', tone: 'light' },
    { value: '95%', label: 'Client satisfaction rate', tone: 'orange' },
  ];
}
