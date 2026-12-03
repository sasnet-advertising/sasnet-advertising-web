import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE, telHref } from '../../core/site';
import { Icon } from '../../shared/icon/icon';
import { PageBanner } from '../../shared/page-banner/page-banner';

@Component({
  selector: 'app-contact-page',
  imports: [PageBanner, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
})
export class ContactPage {
  protected readonly site = SITE;
  protected readonly telHref = telHref;
}
