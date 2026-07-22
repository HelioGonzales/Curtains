import { Component, inject, signal, HostListener, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // <-- Importa isPlatformBrowser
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
  private platformId = inject(PLATFORM_ID); // <-- Inyectamos el ID de plataforma

  // CORREGIDO: Inicializamos en false para evitar el error NG0100 de SSR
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
    // Solo ejecutamos el cálculo inicial si estamos en el navegador
    if (isPlatformBrowser(this.platformId)) {
      this.onScroll();
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    // CORREGIDO: Protegemos contra el error "window is not defined"
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 40);
    }
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const t = e.target as HTMLElement;
    if (!t.closest('.lang-selector')) this.langOpen.set(false);
  }

  onNav(event: Event, section: SectionId): void {
    event.preventDefault();
    this.mobileOpen.set(false);

    if (this.router.url !== '/') {
      this.router.navigate(['/']).then(() => {
        setTimeout(() => this.scroll.scrollToSection(section), 100);
      });
    } else {
      this.scroll.scrollToSection(section);
    }
  }

  goHome(event: Event): void {
    event.preventDefault();
    if (this.router.url !== '/') {
      this.router.navigate(['/']);
    } else {
      this.scroll.scrollToSection('hero');
    }
  }

  selectLang(code: LangCode): void {
    this.langOpen.set(false);
    this.i18n.use(code).subscribe({
      error: (err) => console.error(`Error cargando el idioma ${code}:`, err)
    });
  }

  protected get currentUrl() { return this.router.url; }
}
