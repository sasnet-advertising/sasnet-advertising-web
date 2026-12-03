import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { fromEvent } from 'rxjs';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { Icon } from './shared/icon/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
})
export class App {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly showTop = signal(false);

  constructor() {
    afterNextRender(() => {
      const update = () => this.showTop.set(window.scrollY > 500);
      update();
      const subscription = fromEvent(window, 'scroll', { passive: true }).subscribe(update);
      this.destroyRef.onDestroy(() => subscription.unsubscribe());
    });
  }

  protected scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
