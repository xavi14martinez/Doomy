import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CartService } from '../../features/cart/services/cart.service';

/**
 * Provides the shared marketplace header and reactive cart counter.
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

  /** Total number of units currently in the shopping cart. */
  protected readonly cartItemCount = this.cartService.itemCount;
}
