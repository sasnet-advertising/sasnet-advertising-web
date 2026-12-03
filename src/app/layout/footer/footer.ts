import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../core/content/services';
import { NAV_LINKS, SITE, telHref } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly site = SITE;
  protected readonly links = NAV_LINKS;
  protected readonly services = SERVICES;
  protected readonly year = new Date().getFullYear();
  protected readonly telHref = telHref;
  protected readonly newsletterEmail = signal('');
  protected readonly newsletterNotice = signal('');

  protected onNewsletterInput(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.newsletterEmail.set(target.value);
    }
  }

  protected subscribe(event: Event): void {
    event.preventDefault();
    const email = this.newsletterEmail().trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.newsletterNotice.set('Enter a valid email address.');
      return;
    }
    this.newsletterNotice.set('Newsletter signup is not connected yet, so this address was not saved.');
  }
}
