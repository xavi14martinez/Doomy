import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { AccountSidebar } from '../../features/account/components/account-sidebar/account-sidebar';
import { CartService } from '../../features/cart/services/cart.service';

/** Categories displayed in the main marketplace navigation. */
interface StoreCategory {
  label: string;
  slug: string;
  icon: string;
}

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

  /** Number of units currently in the cart. */
  protected readonly cartItemCount = this.cartService.itemCount;

  /** Controls the visibility of the simulated account sidebar. */
  protected readonly accountOpen = signal(false);

  /** Main product categories available in the marketplace. */
  protected readonly categories: StoreCategory[] = [
    { label: 'Belleza', slug: 'beauty', icon: '✳' },
    { label: 'Hogar', slug: 'home-decoration', icon: '⌂' },
    { label: 'Moda', slug: 'mens-shirts', icon: '◇' },
    { label: 'Tecnología', slug: 'smartphones', icon: '▣' },
    { label: 'Accesorios', slug: 'womens-bags', icon: '◈' },
    { label: 'Deporte', slug: 'sports-accessories', icon: '◎' },
    { label: 'Alimentación', slug: 'groceries', icon: '✿' },
    { label: 'Vehículos', slug: 'vehicle', icon: '↗' },
  ];

  /** Opens the account sidebar. */
  protected openAccount(): void {
    this.accountOpen.set(true);
  }

  /** Closes the account sidebar. */
  protected closeAccount(): void {
    this.accountOpen.set(false);
  }
}
