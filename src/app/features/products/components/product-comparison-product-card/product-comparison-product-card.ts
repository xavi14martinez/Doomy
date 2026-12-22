import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { Product } from '../../models/product';

/**
 * Displays a product card and optionally allows selecting another product.
 */
@Component({
  selector: 'app-product-comparison-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-comparison-product-card.html',
  styleUrl: './product-comparison-product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComparisonProductCard {
  /** Product displayed by the card. */
  readonly product = input.required<Product>();

  /** Label describing the role of the product in the comparison. */
  readonly label = input.required<string>();

  /** Whether the product selector should be displayed. */
  readonly selectable = input(false);

  /** Alternative products available in the selector. */
  readonly candidates = input<Product[]>([]);

  /** Notifies the parent when another product is selected. */
  readonly productSelected = output<number>();

  /**
   * Emits the selected product ID.
   * @param event Native select change event.
   */
  protected selectProduct(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    if (value) {
      this.productSelected.emit(Number(value));
    }
  }

  /** Generates a unique selector ID based on the product ID. */
  protected selectId(): string {
    return `comparison-product-${this.product().id}`;
  }
}
