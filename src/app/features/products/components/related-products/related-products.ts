import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Product } from '../../models/product';
import { ProductCard } from '../product-card/product-card';

/**
 * Displays products related to the product currently being viewed.
 */
@Component({
  selector: 'app-related-products',
  imports: [RouterLink, ProductCard],
  templateUrl: './related-products.html',
  styleUrl: './related-products.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RelatedProducts {
  readonly products = input.required<Product[]>();
}
