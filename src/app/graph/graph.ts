import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-graph',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './graph.html',
  styleUrl: './graph.css',
})
export class Graph {
  readonly labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  readonly values = [120, 150, 110, 190, 165, 210, 195, 240, 225, 260, 248, 310];

  readonly chartPoints = this.values.map((value, index) => {
    const x = 42 + index * 52;
    const y = 200 - ((value - 100) / 240) * 160;
    return { x, y };
  });

  readonly linePath = this.chartPoints
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  readonly areaPath = `${this.linePath} L ${this.chartPoints[this.chartPoints.length - 1].x} 200 L ${this.chartPoints[0].x} 200 Z`;
}
