import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  styles: [
    `
      section {
        display: flex;
        justify-content: space-between;
        margin: 0 10rem;
      }
      nav {
        display: flex;
        gap: 2rem;
        align-items: center;
      }

    `,
  ],
  template: `
    <section>
      <div>
        <img src="assets/front-end.svg" width="100" alt="Logo" />
      </div>
      <nav>
        <a routerLink="/">Home</a>
        <a routerLink="/about">About</a>
        <a routerLink="/contact">Contact</a>
        <a routerLink="/blog">Skills</a>
      </nav>
    </section>
  `,
})
export class HeaderComponent {}
