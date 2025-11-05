import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../data.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styles: [
    `
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1rem;
      }
      .card {
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        overflow: hidden;
        background: white;
      }
      .card img {
        width: 100%;
        height: auto;
        display: block;
      }
      .card .body {
        padding: 0.5rem;
      }
      .search {
        margin-bottom: 1rem;
      }
    `
  ]
})
export class GalleryComponent {
  query = signal('');
  items: { id: number; title: string; img: string; description: string }[] = [];
  filtered = computed(() =>
    this.items.filter(i => i.title.toLowerCase().includes(this.query().toLowerCase()))
  );

  constructor(private data: DataService) {
    this.items = data.items;
  }
}
