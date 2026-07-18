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

  onNav(event: Event, section: SectionId): void {
    event.preventDefault();
    this.mobileOpen.set(false);
    this.scroll.scrollToSection(section);
  }

  goHome(event: Event): void {
    event.preventDefault();
    this.scroll.scrollToSection('hero');
  }

  selectLang(code: LangCode): void {
    this.langOpen.set(false);
    this.i18n.use(code);
  }

  protected get currentUrl() { return this.router.url; }
}
