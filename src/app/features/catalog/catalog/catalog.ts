import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../../core/i18n/i18n';
import { TranslatePipe } from '../../../core/i18n/translate-pipe';
import { ScrollService } from '../../../core/services/scroll';
import { ContactService } from '../../../core/services/contact';
import { CatalogService } from '../../../core/services/catalog';
import { Product, ProductCategory } from '../../../core/services/product.model';
import { RevealDirective } from '../../../shared/reveal';

type Filter = ProductCategory | 'all';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe, RevealDirective],
  templateUrl: './catalog.html',
  styleUrls: ['./catalog.html'] 
})


export class CatalogComponent {
  protected i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  private contactSvc = inject(ContactService);
  private catalog = inject(CatalogService);

  private allProducts: Product[] = this.catalog.getProducts();

  active = signal<Filter>('all');
  filtered = computed(() => {
    const f = this.active();
    return f === 'all' ? this.allProducts : this.allProducts.filter((p) => p.category === f);
  });

  filters = [
    { value: 'all' as Filter, labelKey: 'catalog.filterAll' },
    { value: 'roller' as Filter, labelKey: 'categories.items.roller.title' },
    { value: 'blackout' as Filter, labelKey: 'categories.items.blackout.title' },
    { value: 'traditional' as Filter, labelKey: 'categories.items.traditional.title' },
    { value: 'motorized' as Filter, labelKey: 'categories.items.motorized.title' },
  ];

  modalOpen = signal(false);
  selectedProduct = signal<Product | null>(null);
  sending = signal(false);
  result = signal<'idle' | 'success' | 'error'>('idle');
  quoteForm = { name: '', email: '', message: '' };

  setFilter(f: Filter): void {
    this.active.set(f);
  }

  openQuote(p: Product): void {
    this.selectedProduct.set(p);
    this.result.set('idle');
    this.modalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeQuote(): void {
    this.modalOpen.set(false);
    this.selectedProduct.set(null);
    document.body.style.overflow = '';
  }

  submitQuote(): void {
    if (!this.quoteForm.name || !this.quoteForm.email) return;
    this.sending.set(true);
    this.result.set('idle');
    const product = this.selectedProduct()?.name;
    this.contactSvc.send({ ...this.quoteForm, product }).subscribe({
      next: () => {
        this.sending.set(false);
        this.result.set('success');
        this.quoteForm = { name: '', email: '', message: '' };
        setTimeout(() => this.closeQuote(), 1800);
      },
      error: () => {
        this.sending.set(false);
        this.result.set('error');
      },
    });
  }

  goContact(event: Event): void {
    event.preventDefault();
    this.scroll.scrollToSection('contact');
  }
}