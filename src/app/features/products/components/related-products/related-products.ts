import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ProductCard } from '../product-card/product-card';
import type { Product } from '../../models/product';

/**
 * Displays products related to the product currently being viewed.
 */
@Component({
  selector: 'app-related-products',
  imports: [ProductCard],
  templateUrl: './related-products.html',
  styleUrl: './related-products.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedProducts {
  readonly products = input.required<Product[]>();
}
