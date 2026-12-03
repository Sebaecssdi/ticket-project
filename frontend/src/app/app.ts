import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
  tickets = [{
    id: 1,
    title: "Titulo de prueba para front",
    description: "ticket de prueba numero 1"
  },
  {
    id: 2,
    title: "Titulo de prueba para front 2",
    description: "ticket de prueba numero 2" 
  },
  {
    id: 3,
    title: "Titulo de prueba 3",
    description: "Descripcion de prueba 3"
  }];
}


