import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { AccountSidebar } from '../../features/account/components/account-sidebar/account-sidebar';
import { CartService } from '../../features/cart/services/cart.service';
import { getCategoryLabel } from '../../features/products/utils/category-labels';
import { ProductService } from '../../features/products/services/product.service';

/**
 * Provides the sticky marketplace navigation and cart counter.
 * Account panel visibility is delegated to the account feature.
 */
@Component({
  selector: 'app-store-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AccountSidebar],
  templateUrl: './store-header.html',
  styleUrl: './store-header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreHeader {
  private readonly cartService = inject(CartService);
  private readonly productService = inject(ProductService);

  /** Number of units currently in the cart. */
  protected readonly cartItemCount = this.cartService.itemCount;

  /** Controls the visibility of the simulated account sidebar. */
  protected readonly accountOpen = signal(false);

  /** Loads the same category source used by the product catalogue. */
  private readonly categoriesResource = this.productService.categoriesResource();

  /** Categories prepared for display while preserving their API slugs. */
  protected readonly categories = computed(() =>
    this.categoriesResource.hasValue()
      ? this.categoriesResource.value().map((slug) => ({
          slug,
          label: getCategoryLabel(slug),
        }))
      : [],
  );

  /** Opens the account sidebar. */
  protected openAccount(): void {
    this.accountOpen.set(true);
  }

  /** Closes the account sidebar. */
  protected closeAccount(): void {
    this.accountOpen.set(false);
  }
}
