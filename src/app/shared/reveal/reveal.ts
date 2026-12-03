import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
})
export class Reveal {
  private readonly element = inject(ElementRef<HTMLElement>);

  constructor() {
    afterNextRender(() => {
      const node = this.element.nativeElement;
      node.classList.add('reveal');
      if (
        typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        node.classList.add('is-visible');
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            node.classList.add('is-visible');
            observer.disconnect();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(node);
    });
  }
}
