import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { Product } from '../../models/product';

/**
 * Displays a side-by-side table comparing two products.
 * Contains presentation logic only; product selection remains in the parent.
 */
@Component({
  selector: 'app-product-comparison-table',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './product-comparison-table.html',
  styleUrl: './product-comparison-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComparisonTable {
  /** First product in the comparison. */
  readonly firstProduct = input.required<Product>();

  /** Second product in the comparison. */
  readonly secondProduct = input.required<Product>();

  /**
   * Formats product dimensions for display.
   * @param product Product whose dimensions must be displayed.
   */
  protected dimensionsLabel(product: Product): string {
    const dimensions = product.dimensions;

    if (!dimensions) {
      return 'No disponible';
    }

    return `${dimensions.width} × ${dimensions.height} × ${dimensions.depth} cm`;
  }
}
