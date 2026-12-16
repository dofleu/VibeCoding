import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-herobloc-figma',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './herobloc-figma.html',
  styleUrl: './herobloc-figma.css',
})
export class HeroBlocFigma {
  @Input() title: string = 'Introduce your product';
  @Input() body: string =
    'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim.';
  @Input() btnTxt: string = 'Cancel';
  @Input() cardTitle: string = 'Title';
  @Input() price: number = 50;
  @Input() features: string[] = ['List item', 'List item', 'List item', 'List item', 'List item'];
}
