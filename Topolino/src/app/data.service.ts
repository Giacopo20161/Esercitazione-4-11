import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {
  resources = [
    { title: 'Explore the Docs', link: 'https://angular.dev' },
    { title: 'Learn with Tutorials', link: 'https://angular.dev/tutorials' },
    { title: 'Prompt and best practices for AI', link: 'https://angular.dev/ai/develop-with-ai' },
    { title: 'CLI Docs', link: 'https://angular.dev/tools/cli' },
    { title: 'Angular Language Service', link: 'https://angular.dev/tools/language-service' },
    { title: 'Angular DevTools', link: 'https://angular.dev/tools/devtools' }
  ];

  // gallery items: uso immagini esterne (picsum) per evitare assets locali
  items = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    title: `Photo ${i + 1}`,
    img: `https://picsum.photos/seed/topolino-${i + 1}/400/250`,
    description: `Descrizione dell'immagine ${i + 1}`
  }));
}
