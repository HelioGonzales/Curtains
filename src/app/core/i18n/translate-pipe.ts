import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n';

@Pipe({ name: 't', standalone: true, pure: false })
export class TranslatePipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(path: string): string {
    return this.i18n.t(path);
  }
}
