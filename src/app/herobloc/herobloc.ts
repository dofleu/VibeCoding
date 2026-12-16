import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-herobloc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './herobloc.html',
  styleUrl: './herobloc.css',
})
export class HeroBloc {
  @Input() title: string = 'Welcome';
  @Input() subtitle: string = 'Create your next amazing project';
  @Input() backgroundImage: string = '';
  @Input() backgroundColor: string = '#6366f1';
  @Input() ctaText: string = 'Get Started';
  @Input() ctaLink: string = '#';
}
