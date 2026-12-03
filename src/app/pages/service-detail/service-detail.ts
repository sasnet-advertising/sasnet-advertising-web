import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../core/content/services';
import { SITE } from '../../core/site';
import { Icon } from '../../shared/icon/icon';
import { PageBanner } from '../../shared/page-banner/page-banner';

@Component({
  selector: 'app-service-detail',
  imports: [RouterLink, PageBanner, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './service-detail.html',
})
export class ServiceDetail {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  readonly slug = input.required<string>();
  protected readonly service = computed(() => SERVICES.find((item) => item.slug === this.slug()));
  protected readonly others = computed(() => SERVICES.filter((item) => item.slug !== this.slug()));

  constructor() {
    effect(() => {
      const service = this.service();
      this.title.setTitle(service ? `${service.title} | ${SITE.name}` : `Service | ${SITE.name}`);
      if (service) {
        this.meta.updateTag({ name: 'description', content: service.summary });
      }
    });
  }
}
