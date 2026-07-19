import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../../core/i18n/i18n';
import { TranslatePipe } from '../../../core/i18n/translate-pipe';
import { ScrollService } from '../../../core/services/scroll';
import { ContactService } from '../../../core/services/contact';
import { RevealDirective } from '../../../shared/reveal';

interface StatItem {
  key: string;
  value: string;
}

interface CategoryCard {
  key: 'roller' | 'blackout' | 'traditional' | 'motorized';
  image: string;
}

interface GalleryItem {
  image: string;
  title: string;
  place: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe, RevealDirective],
  templateUrl: './landing.html',
  styleUrls: ['./landing.scss']
})
export class LandingComponent {
  protected i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  private contactSvc = inject(ContactService);

  sending = signal(false);
  result = signal<'idle' | 'success' | 'error'>('idle');

  form = { name: '', email: '', message: '' };

  // Corregido: Llaves directas alineadas con el archivo JSON
  stats: StatItem[] = [
    { key: 'about.stat1', value: '20+' },
    { key: 'about.stat2', value: '850+' },
    { key: 'about.stat3', value: '120+' },
    { key: 'about.stat4', value: '14' },
  ];

  // Corregido: Claves de categorías listas para interpolación dinámica
  categoryCards: CategoryCard[] = [
    { key: 'roller', image: 'https://images.pexels.com/photos/6585598/pexels-photo-6585598.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { key: 'blackout', image: 'https://images.pexels.com/photos/6444/pencil-typography-black-design.jpg?auto=compress&cs=tinysrgb&w=800' },
    { key: 'traditional', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { key: 'motorized', image: 'https://images.pexels.com/photos/3935352/pexels-photo-3935352.jpeg?auto=compress&cs=tinysrgb&w=800' },
  ];

  galleryItems: GalleryItem[] = [
    { image: 'https://images.pexels.com/photos/2029698/pexels-photo-2029698.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Suite Royal', place: 'Warszawa' },
    { image: 'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Penthouse', place: 'Kraków' },
    { image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Boutique Hotel', place: 'Praga' },
    { image: 'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Living Room', place: 'Wrocław' },
    { image: 'https://images.pexels.com/photos/3935351/pexels-photo-3935351.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Atrium', place: 'Gdańsk' },
    { image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=900', title: 'Villa', place: 'Poznań' },
  ];

  goToContact(event: Event): void {
    event.preventDefault();
    this.scroll.scrollToSection('contact');
  }

  submit(): void {
    if (!this.form.name || !this.form.email || !this.form.message) return;
    this.sending.set(true);
    this.result.set('idle');
    this.contactSvc.send({ ...this.form }).subscribe({
      next: () => {
        this.sending.set(false);
        this.result.set('success');
        this.form = { name: '', email: '', message: '' };
      },
      error: () => {
        this.sending.set(false);
        this.result.set('error');
      },
    });
  }
}