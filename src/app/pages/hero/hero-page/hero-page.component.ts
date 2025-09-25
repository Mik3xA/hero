import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-page.component.html'
})
export class HeroPageComponent {

  name = signal<string>('Ironman');
  age = signal<number>(45);

  getHeroDescription(): string {
    return `${this.name()} - ${this.age()}`;
  }
  changeHero(): void {
    this.name.set('Spiderman');
    this.age.set(22);
  }
  changeAge(): void {
    this.age.set(60);
  }

  resetForm(): void {
    this.name.set('Ironman');
    this.age.set(45);
  }
}
