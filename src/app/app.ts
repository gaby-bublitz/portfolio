import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { McButton } from './components/mc-button/mc-button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, McButton],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
