import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE } from './site';

@Injectable()
export class SiteTitleStrategy extends TitleStrategy {
  private readonly documentTitle = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    const fullTitle = pageTitle ? `${pageTitle} | ${SITE.name}` : SITE.name;
    this.documentTitle.setTitle(fullTitle);
    this.meta.updateTag({ property: 'og:title', content: fullTitle });

    const description = this.descriptionFrom(snapshot);
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
  }

  private descriptionFrom(snapshot: RouterStateSnapshot): string {
    let route: ActivatedRouteSnapshot | null = snapshot.root;
    let description = '';
    while (route) {
      const value = route.data['description'];
      if (typeof value === 'string') {
        description = value;
      }
      route = route.firstChild;
    }
    return description;
  }
}
