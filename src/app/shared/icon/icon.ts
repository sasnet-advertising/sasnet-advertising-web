import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconName } from '../../core/models';

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('menu') {
          <path d="M4 7h16M4 12h16M4 17h16" />
        }
        @case ('close') {
          <path d="M6 6l12 12M18 6L6 18" />
        }
        @case ('arrow-up') {
          <path d="M12 19V5M6 11l6-6 6 6" />
        }
        @case ('arrow-right') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('arrow-up-right') {
          <path d="M7 17L17 7M9 7h8v8" />
        }
        @case ('chevron-down') {
          <path d="M6 9l6 6 6-6" />
        }
        @case ('phone') {
          <path
            d="M6.5 3.5h3l1.5 3.5-2 1.2a12 12 0 0 0 5.8 5.8l1.2-2 3.5 1.5v3A2 2 0 0 1 18 18 15 15 0 0 1 3 6a2 2 0 0 1 2-2.5h1.5z"
          />
        }
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 7 9-7" />
        }
        @case ('map-pin') {
          <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
          <circle cx="12" cy="10" r="2.2" />
        }
        @case ('calendar') {
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M8 3.5V7M16 3.5V7M3.5 10h17" />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.5l3 2" />
        }
        @case ('check') {
          <path d="M5 12.5l4.2 4.2L19 7" />
        }
        @case ('pencil') {
          <path d="M4 20l4.2-1 10-10-3.2-3.2-10 10L4 20z" />
          <path d="M13.5 6.3l3.2 3.2" />
        }
        @case ('tool') {
          <path d="M14.5 6.5a3.5 3.5 0 0 0-4.8 4.6L4 16.8 7.2 20l5.7-5.7a3.5 3.5 0 0 0 4.6-4.8L15 12l-3-3 2.5-2.5z" />
        }
        @case ('layers') {
          <path d="M12 3l9 5-9 5L3 8l9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        }
        @case ('shield') {
          <path d="M12 3l7 3v6c0 4.2-2.8 7.2-7 9-4.2-1.8-7-4.8-7-9V6l7-3z" />
        }
        @case ('lightbulb') {
          <path d="M9 18h6M10 21h4" />
          <path d="M8 14a5 5 0 1 1 8 0c-.8.8-1.5 1.6-1.7 2.5H9.7C9.5 15.6 8.8 14.8 8 14z" />
        }
        @case ('award') {
          <circle cx="12" cy="9" r="5" />
          <path d="M8.5 13.5L7 21l5-2.2L17 21l-1.5-7.5" />
        }
        @case ('zap') {
          <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
        }
        @case ('tag') {
          <path d="M20 13l-7 7-9-9V4h7l9 9z" />
          <circle cx="7.5" cy="7.5" r="1" />
        }
        @case ('truck') {
          <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
          <circle cx="7" cy="18" r="1.6" />
          <circle cx="17" cy="18" r="1.6" />
        }
      }
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(22);
}
