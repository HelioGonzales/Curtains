import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export type LangCode = 'pl' | 'uk' | 'cs' | 'de' | 'en';

export interface LangOption {
  code: LangCode;
  label: string;
  flag: string;
}

export type Translation = Record<string, any>;

@Injectable({ providedIn: 'root' })
export class I18nService {
  private http = inject(HttpClient);

  readonly languages: LangOption[] = [
    { code: 'pl', label: 'Polski', flag: '🇵🇱' },
    { code: 'uk', label: 'Українська', flag: '🇺🇦' },
    { code: 'cs', label: 'Čeština', flag: '🇨🇿' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
  ];

  readonly current = signal<LangCode>('pl');
  readonly dict = signal<Translation>({});

  readonly currentLang = computed(() =>
    this.languages.find((l) => l.code === this.current()) ?? this.languages[0]
  );

  private loaded = new Set<LangCode>();

  /** Load a language's JSON dictionary (idempotent). */
  use(lang: LangCode): Observable<Translation> {
    if (this.loaded.has(lang) && lang === this.current()) {
      return of(this.dict());
    }
    return this.http.get<Translation>(`assets/i18n/${lang}.json`).pipe(
      tap((d) => {
        this.dict.set(d);
        this.current.set(lang);
        this.loaded.add(lang);
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('lang', lang);
        }
      }),
      catchError(() => {
        // Fallback to empty dict so UI doesn't crash
        this.dict.set({});
        return of({});
      })
    );
  }

  /** Resolve a dotted path like "nav.home" against the current dictionary. */
  t(path: string): string {
    const parts = path.split('.');
    let node: any = this.dict();
    for (const p of parts) {
      node = node?.[p];
      if (node == null) break;
    }
    return typeof node === 'string' ? node : path;
  }
}
