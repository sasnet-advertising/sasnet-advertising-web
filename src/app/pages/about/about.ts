import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VALUES } from '../../core/content/home';
import { SERVICES } from '../../core/content/services';
import { CircleLink } from '../../shared/circle-link/circle-link';
import { Icon } from '../../shared/icon/icon';
import { PageBanner } from '../../shared/page-banner/page-banner';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-about',
  imports: [RouterLink, PageBanner, Icon, CircleLink, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
})
export class About {
  protected readonly values = VALUES;
  protected readonly services = SERVICES;
}
