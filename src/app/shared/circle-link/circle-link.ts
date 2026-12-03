import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'a[appCircleLink]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'circle-btn' },
  template: `
    <span class="circle-btn__circle" aria-hidden="true"><span class="circle-btn__arrow"></span></span>
    <span class="circle-btn__text"><ng-content /></span>
  `,
})
export class CircleLink {}
