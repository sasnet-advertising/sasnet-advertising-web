import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICES } from '../../core/content/services';
import { PageBanner } from '../../shared/page-banner/page-banner';
import { Reveal } from '../../shared/reveal/reveal';
import { ServiceCard } from '../../shared/service-card/service-card';

@Component({
  selector: 'app-services-page',
  imports: [PageBanner, ServiceCard, Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './services.html',
})
export class ServicesPage {
  protected readonly services = SERVICES;
}
