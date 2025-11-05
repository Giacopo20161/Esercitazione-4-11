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

  // gallery items: themed "Topolino" comics with brief descriptions.
  // NOTE: images use picsum placeholders (seeded) — replace with real covers/URLs if needed.
  items = [
    {
      id: 1,
      title: 'Topolino e il Tesoro Perduto',
      img: 'https://static.wikia.nocookie.net/paperpedia/images/2/2b/Topolino_%26_Pippo_in_I_predatori_del_tempio_perduto.jpg/revision/latest?cb=20180522123213&path-prefix=it',
      description: 'Un’avventura classica: Topolino segue una mappa misteriosa per trovare un antico tesoro.'
    },
    {
      id: 2,
      title: 'Topolino e la Macchina del Tempo',
      img: 'https://static.wikia.nocookie.net/paperpedia/images/3/3e/Ritorno_al_passato.jpg/revision/latest?cb=20120925125410&path-prefix=it',
      description: 'Topolino viaggia nel passato e incontra versioni storiche dei suoi amici, risolvendo un enigma temporale.'
    },
    {
      id: 3,
      title: 'Topolino Detective: Il Caso del Diamante',
      img: 'https://www.fondazionerosellini.eu/wp-content/uploads/2017/10/copertina-catalogo-219x300.jpg',
      description: 'Una storia in stile noir: Topolino indaga sul furto di un prezioso diamante.'
    },
    {
      id: 4,
      title: 'Topolino e l’Isola Misteriosa',
      img: 'https://pictures.abebooks.com/inventory/32022902914.jpg',
      description: 'Un’isola piena di segreti e creature strane: Topolino guida la spedizione per svelarli.'
    },
    {
      id: 5,
      title: 'Topolino e la Festa di Minni',
      img: 'https://it.static.webuy.com/product_images/DVD/DVD%20Bambini/8717418297459_l.jpg',
      description: 'Un racconto leggero e divertente in cui Topolino organizza una festa speciale per Minni.'
    },
    {
      id: 6,
      title: 'Topolino contro Gambadilegno',
      img: 'https://m.media-amazon.com/images/I/71Xfse3nIXL._AC_UF1000,1000_QL80_.jpg',
      description: 'Scontro classico tra eroe e antagonista: piani malvagi e colpi di scena.'
    },
    {
      id: 7,
      title: 'Topolino e l’Enigma della Biblioteca',
      img: 'https://static.wikia.nocookie.net/paperpedia/images/8/8d/Biblioteca.jpeg/revision/latest/thumbnail/width/360/height/360?cb=20190113193611&path-prefix=it',
      description: 'Un mistero intellettuale tra scaffali polverosi: Topolino risolve indizi nascosti nei libri.'
    },
    {
      id: 8,
      title: 'Topolino e il Circo Incredibile',
      img: 'https://www.giornalepop.com/wp-content/uploads/2024/11/jIII2Vk5sukkX5MM1-766x1024.png',
      description: 'Avventure e acrobazie in un circo che nasconde più di un semplice spettacolo.'
    }
  ];
}
