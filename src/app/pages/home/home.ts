import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURED_SOLUTIONS } from '../../core/content/featured';
import { HERO_SLIDES, VALUES } from '../../core/content/home';
import { PORTFOLIO } from '../../core/content/portfolio';
import { SERVICES } from '../../core/content/services';
import { PortfolioItem } from '../../core/models';
import { SITE, telHref } from '../../core/site';
import { CircleLink } from '../../shared/circle-link/circle-link';
import { Icon } from '../../shared/icon/icon';
import { PortfolioCard } from '../../shared/portfolio-card/portfolio-card';
import { Reveal } from '../../shared/reveal/reveal';
import { ServiceCard } from '../../shared/service-card/service-card';

interface MarqueeEntry {
  item: PortfolioItem;
  trackId: string;
}

function loop(items: readonly PortfolioItem[], prefix: string): MarqueeEntry[] {
  return [...items, ...items].map((item, index) => ({ item, trackId: `${prefix}-${index}` }));
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, CircleLink, ServiceCard, PortfolioCard, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly site = SITE;
  protected readonly telHref = telHref;
  protected readonly slides = HERO_SLIDES;
  protected readonly values = VALUES;
  protected readonly services = SERVICES;
  protected readonly featured = FEATURED_SOLUTIONS;
  protected readonly rowOne = loop(PORTFOLIO.slice(0, 6), 'a');
  protected readonly rowTwo = loop(PORTFOLIO.slice(6), 'b');
  protected readonly index = signal(0);
  protected readonly paused = signal(false);

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.paused.set(true);
        return;
      }
      const timer = window.setInterval(() => {
        if (!this.paused() && document.visibilityState === 'visible') {
          this.index.update((value) => (value + 1) % this.slides.length);
        }
      }, 6500);
      this.destroyRef.onDestroy(() => window.clearInterval(timer));
    });
  }

  protected toggleSlideshow(): void {
    this.paused.update((paused) => !paused);
  }

  protected step(direction: number): void {
    const count = this.slides.length;
    this.index.update((value) => (value + direction + count) % count);
  }
}
