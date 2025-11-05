import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styles: [
    `
      .hero {
        width: 100%;
        max-height: 360px;
        object-fit: cover;
        border-radius: 8px;
        display: block;
        margin-bottom: 1rem;
      }
      section {
        max-width: 900px;
        margin: 1.5rem auto;
        padding: 0 1rem;
      }
      .meta {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1rem;
      }
      .title {
        font-size: 2rem;
        margin: 0;
      }
      .subtitle {
        color: #6b7280;
        margin: 0;
      }
      .features {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
        margin: 1rem 0 2rem;
      }
      .feature {
        padding: 0.75rem;
        border-radius: 6px;
        background: #f8fafc;
        border: 1px solid #e6e9ee;
      }
      .actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .btn {
        padding: 0.5rem 0.9rem;
        border-radius: 6px;
        text-decoration: none;
        color: white;
        background: #0ea5e9;
      }
      .btn.secondary {
        background: #94a3b8;
      }
    `
  ]
})
export class HomeComponent {
  title = 'Topolino';
  subtitle = 'Demo client-side Angular per esercitazione';
  hero = 'https://picsum.photos/seed/topolino-hero/1200/400';
  description =
    "Topolino è un sito dimostrativo costruito interamente lato client. Mostra una galleria, risorse utili e il documento di progettazione richiesto dall'esercitazione.";
  features = [
    { title: 'Interfaccia client-side', text: 'Tutte le funzionalità sono implementate senza backend.' },
    { title: 'Galleria', text: 'Immagini dinamiche e ricerca client-side.' },
    { title: 'Documentazione', text: 'Pagina About con analisi e progetto (Fase 1).' }
  ];
}