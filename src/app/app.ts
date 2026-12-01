import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './sections/hero/hero';
import { Welcome } from './sections/welcome/welcome';
import { About } from './sections/about/about';
import { Skills } from './sections/skills/skills';
import { Contact } from './sections/contact/contact';
import { Projects } from './sections/projects/projects';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Welcome, About, Skills, Contact, Projects, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
