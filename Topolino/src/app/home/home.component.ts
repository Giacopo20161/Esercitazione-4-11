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
      /* layout container */
      section {
        max-width: 1100px;
        margin: 1.5rem auto;
        padding: 0 1rem;
      }

      .hero-container {
        display: flex;
        gap: 1.5rem;
        align-items: flex-start;
        justify-content: space-between;
      }

      .hero-left {
        flex: 0 0 45%;
      }
      .hero-right {
        flex: 1 1 55%;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .hero {
        width: 100%;
        height: auto;
        object-fit: cover;
        border-radius: 8px;
        display: block;
      }

      .meta {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .title {
        font-size: 2rem;
        margin: 0;
      }
      .subtitle {
        color: #6b7280;
        margin: 0;
      }
      .lead {
        color: #334155;
        margin-top: 0.25rem;
      }

      /* features removed - simplified presentation */

      .actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 0.25rem;
        flex-wrap: wrap;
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

      /* responsive: stack on small screens */
      @media (max-width: 800px) {
        .hero-container {
          flex-direction: column;
        }
        .hero-left,
        .hero-right {
          flex: 1 1 auto;
        }
      }
    `
  ]
})
export class HomeComponent {
  title = 'Topolino';
  subtitle = '';
  hero = 'https://lumiere-a.akamaihd.net/v1/images/eu_mickey-and-friends_hero-bw_m_0b4a88b1.jpeg?region=0,0,1500,1336';
  description =
    'Creato da Walt Disney e Ub Iwerks nel 1928, Topolino è uno dei personaggi più famosi dei fumetti e dei cartoni animati. È un topo antropomorfo intelligente, curioso, ottimista e coraggioso, sempre pronto ad aiutare gli altri. Vive nella città immaginaria di Topolinia e ha amici fidati come Pippo (stravagante ma leale), Paperino (impulsivo ma dal cuore buono) e la sua compagna Minni. Spesso lavora come detective o giornalista, ruoli che lo portano a risolvere misteri e sventare piani criminali; il suo principale antagonista è Gambadilegno. Nel tempo è diventato un\'icona della cultura pop e continua a essere protagonista di fumetti, serie animate e film apprezzati da tutte le generazioni.';
}