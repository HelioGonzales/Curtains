import { Component, inject, signal, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { I18nService, LangCode } from '../../../core/i18n/i18n';
import { TranslatePipe } from '../../../core/i18n/translate-pipe';
import { ScrollService, SectionId } from '../../../core/services/scroll';

interface NavItem {
  labelKey: string;
  section: SectionId;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent implements OnInit {
  protected i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  private router = inject(Router);

  scrolled = signal(false);
  langOpen = signal(false);
  mobileOpen = signal(false);

  navItems: NavItem[] = [
    { labelKey: 'nav.home', section: 'hero' },
    { labelKey: 'nav.about', section: 'about' },
    { labelKey: 'nav.products', section: 'categories' },
    { labelKey: 'nav.gallery', section: 'gallery' },
    { labelKey: 'nav.contact', section: 'contact' },
  ];

  ngOnInit(): void {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    const t = e.target as HTMLElement;
    if (!t.closest('.lang-selector')) this.langOpen.set(false);
  }

  // CORREGIDO: Navegación inteligente inteligente que detecta si estás en /productos
  onNav(event: Event, section: SectionId): void {
    event.preventDefault();
    this.mobileOpen.set(false);

    if (this.router.url !== '/') {
      // Si está en el catálogo, viaja a la raíz y luego ejecuta el scroll suave
      this.router.navigate(['/']).then(() => {
        setTimeout(() => this.scroll.scrollToSection(section), 100);
      });
    } else {
      // Si ya está en la landing, hace el scroll directo
      this.scroll.scrollToSection(section);
    }
  }

  // CORREGIDO: Retorno seguro al inicio
  goHome(event: Event): void {
    event.preventDefault();
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    } else {
      this.scroll.scrollToSection('hero');
    }
  }

  // CORREGIDO: Se agregó el .subscribe() indispensable para activar la traducción
  selectLang(code: LangCode): void {
    this.langOpen.set(false);
    this.i18n.use(code).subscribe({
      error: (err) => console.error(`Error cargando el idioma ${code}:`, err)
    });
  }

  protected get currentUrl() { return this.router.url; }
}