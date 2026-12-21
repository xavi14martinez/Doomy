import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AccountButton } from '../../features/account/components/account-button/account-button';
import { AccountSidebar } from '../../features/account/components/account-sidebar/account-sidebar';
import { CartButton } from '../../features/cart/components/cart-button/cart-button';
import { CartService } from '../../features/cart/services/cart.service';

/**
 * Composes the shared marketplace header.
 * Feature-specific controls manage their own presentation and behavior.
 */
@Component({
  selector: 'app-store-header',
  standalone: true,
  imports: [RouterLink, AccountButton, AccountSidebar, CartButton],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreHeader {
  private readonly cartService = inject(CartService);

  /** Number of units currently in the cart. */
  protected readonly cartItemCount = this.cartService.itemCount;

  /** Controls the visibility of the simulated account sidebar. */
  protected readonly accountOpen = signal(false);

  /** Opens the account sidebar. */
  protected openAccount(): void {
    this.accountOpen.set(true);
  }

  /** Closes the account sidebar. */
  protected closeAccount(): void {
    this.accountOpen.set(false);
  }
}
