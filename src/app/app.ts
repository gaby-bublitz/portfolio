import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { McButton } from './components/mc-button/mc-button';
import { Hero } from './sections/hero/hero';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, McButton, Hero],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
