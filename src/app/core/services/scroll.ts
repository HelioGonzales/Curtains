import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

export type SectionId = 'hero' | 'about' | 'categories' | 'gallery' | 'contact';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private router = inject(Router);

  /** Navigate to landing if needed, then smooth-scroll to the given section. */
  async scrollToSection(section: SectionId): Promise<void> {
    const onLanding = this.router.url === '/' || this.router.url === '';
    const go = () => this.doScroll(section);

    if (onLanding) {
      go();
      return;
    }
    // Navigate to landing, then scroll after navigation completes.
    await this.router.navigateByUrl('/');
    // Wait for the landing view to render.
    setTimeout(go, 80);
  }

  private doScroll(section: SectionId): void {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(section);
    if (!el) return;
    const headerOffset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
