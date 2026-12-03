import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceItem } from '../../core/models';

@Component({
  selector: 'app-service-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  templateUrl: './service-card.html',
})
export class ServiceCard {
  readonly service = input.required<ServiceItem>();
}
