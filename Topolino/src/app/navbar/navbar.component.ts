import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styles: [
    `
      nav {
        display: flex;
        gap: 1rem;
        padding: 0.5rem 0;
      }
      a {
        text-decoration: none;
        color: inherit;
      }
    `
  ]
})
export class NavbarComponent {}
