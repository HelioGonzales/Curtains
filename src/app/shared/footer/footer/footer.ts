import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService, LangCode } from '../../../core/i18n/i18n';
import { TranslatePipe } from '../../../core/i18n/translate-pipe';
import { ScrollService, SectionId } from '../../../core/services/scroll';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './footer.html',
  styleUrls: ['footer.scss']
})

export class FooterComponent {
  protected i18n = inject(I18nService);
  private scroll = inject(ScrollService);
  year = new Date().getFullYear();

  socials = [
    { name: 'Instagram', url: 'https://instagram.com', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>' },
    { name: 'Pinterest', url: 'https://pinterest.com', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 13l3-3 3 3"/></svg>' },
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v0.01M11 17v-4a2 2 0 014 0v4M11 10v7"/></svg>' },
  ];

  go(event: Event, section: SectionId): void {
    event.preventDefault();
    this.scroll.scrollToSection(section);
  }
}