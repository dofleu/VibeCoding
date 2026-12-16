import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CarouselItem {
  title: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
})
export class Carousel {
  @ViewChild('track') private track?: ElementRef<HTMLElement>;

  readonly items: CarouselItem[] = [
    { title: 'Strategy & direction', image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85', alt: 'Team discussing a strategy around a table' },
    { title: 'Spaces that inspire', image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85', alt: 'Bright modern office space' },
    { title: 'People first', image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85', alt: 'Colleagues collaborating together' },
    { title: 'Ideas in motion', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85', alt: 'Creative team meeting' },
  ];

  scroll(direction: number): void {
    this.track?.nativeElement.scrollBy({ left: direction * 390, behavior: 'smooth' });
  }
}
