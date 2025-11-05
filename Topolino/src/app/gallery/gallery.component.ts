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
      .gallery-header {
        text-align: center;
        margin-bottom: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        align-items: center;
      }

      .search-bar {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: min(640px, 92%);
        background: #fff;
        padding: 0.35rem 0.5rem;
        border-radius: 999px;
        box-shadow: 0 6px 18px rgba(2, 6, 23, 0.06);
        border: 1px solid rgba(2, 6, 23, 0.06);
      }
      .search-icon {
        width: 18px;
        height: 18px;
        fill: #64748b;
        flex: 0 0 18px;
      }
      .search-input {
        border: none;
        outline: none;
        font-size: 0.95rem;
        padding: 0.4rem 0.25rem;
        width: 100%;
        background: transparent;
        color: inherit;
      }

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
        transition: transform 0.18s ease, box-shadow 0.18s ease;
      }
      .card:hover {
        transform: translateY(-6px);
        box-shadow: 0 10px 26px rgba(2, 6, 23, 0.08);
      }
      .card img {
        width: 100%;
        height: auto;
        display: block;
      }
      .card .body {
        padding: 0.75rem;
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
