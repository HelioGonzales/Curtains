import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { HeaderComponent } from './shared/header/header/header';
import { FooterComponent } from './shared/footer/footer/footer';
import { I18nService } from './core/i18n/i18n';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  private i18n = inject(I18nService);
  private router = inject(Router);

  ngOnInit(): void {
    // Load default language (Polish)
    this.i18n.use('pl').subscribe();

    // Scroll to top on route change (except fragment navigation handled by ScrollService)
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        if (!e.url.includes('#')) {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      }
    });
  }
}
