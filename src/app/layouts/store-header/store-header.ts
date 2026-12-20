import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';

/**
 * Provides the shared marketplace header, including navigation,
 * a reactive cart item counter and product search.
 */
@Component({
  selector: 'app-store-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreHeader {
  /** Shared cart state used to display the current number of units. */
  private readonly cartService = inject(CartService);

  /** Emits the submitted search term to the parent component. */
  readonly searchSubmitted = output<string>();

  /** Stores the current value entered in the search field. */
  protected readonly searchTerm = signal('');

  /** Total number of units currently in the shopping cart. */
  protected readonly cartItemCount = this.cartService.itemCount;

  /**
   * Updates the search field value.
   * @param event Native input event.
   */
  protected onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  /**
   * Submits a trimmed search term when it is not empty.
   * @param event Native form submission event.
   */
  protected onSearchSubmit(event: Event): void {
    event.preventDefault();

    const searchTerm = this.searchTerm().trim();

    if (!searchTerm) {
      return;
    }

    this.searchSubmitted.emit(searchTerm);
  }
}
