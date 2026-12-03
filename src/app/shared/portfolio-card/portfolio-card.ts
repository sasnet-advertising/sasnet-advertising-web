import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioItem } from '../../core/models';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-portfolio-card',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  templateUrl: './portfolio-card.html',
})
export class PortfolioCard {
  readonly item = input.required<PortfolioItem>();
}
