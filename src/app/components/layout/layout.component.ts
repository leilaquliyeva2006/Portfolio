import { Component } from '@angular/core';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  styles: [`
  main {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100vh;
  }
  app-header {
    border-bottom: 1px solid #ccc;
  }
  `],
  template: `
    <main>
    <app-header></app-header>
    <router-outlet></router-outlet>
    <app-footer></app-footer>
    </main>
  `
})
export class LayoutComponent {}

