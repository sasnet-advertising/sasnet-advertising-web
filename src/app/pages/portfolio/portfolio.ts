import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from '../../core/content/portfolio';
import { PageBanner } from '../../shared/page-banner/page-banner';
import { PortfolioCard } from '../../shared/portfolio-card/portfolio-card';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-portfolio-page',
  imports: [PageBanner, PortfolioCard, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './portfolio.html',
})
export class PortfolioPage {
  private readonly router = inject(Router);

  readonly category = input<string>();
  protected readonly categories = ['All', ...PORTFOLIO_CATEGORIES];
  protected readonly active = computed(() => {
    const value = this.category();
    return value && this.categories.some((category) => category === value) ? value : 'All';
  });
  protected readonly items = computed(() => {
    const active = this.active();
    return active === 'All' ? PORTFOLIO : PORTFOLIO.filter((item) => item.category === active);
  });

  protected select(category: string): void {
    void this.router.navigate([], {
      queryParams: category === 'All' ? {} : { category },
    });
  }
}
