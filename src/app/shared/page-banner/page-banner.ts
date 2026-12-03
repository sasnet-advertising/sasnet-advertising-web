import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-banner',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-banner.html',
})
export class PageBanner {
  readonly title = input.required<string>();
  readonly crumb = input.required<string>();
  readonly image = input.required<string>();
  readonly imageAlt = input.required<string>();
}
