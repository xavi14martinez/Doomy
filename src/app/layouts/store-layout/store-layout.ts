import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { AlertMessage } from '../../shared/components/alert-message/alert-message';
import { StoreHeader } from '../store-header/store-header';

/**
 * Provides the shared layout for public marketplace pages.
 * Handles navigation requests coming from the global store header.
 */
@Component({
  selector: 'app-store-layout',
  standalone: true,
  imports: [RouterOutlet, AlertMessage, StoreHeader],
  templateUrl: './store-layout.html',
  styleUrl: './store-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreLayout {
  /** Router used to navigate to the catalogue with the requested search term. */
  private readonly router = inject(Router);

  /**
   * Navigates to the catalogue and exposes the search term in the URL.
   * @param searchTerm Search term emitted by the store header.
   */
  protected onSearchSubmitted(searchTerm: string): void {
    void this.router.navigate(['/'], {
      queryParams: { search: searchTerm },
    });
  }
}
