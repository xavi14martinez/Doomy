import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Loader } from '../../../../shared/components/loader/loader';
import { ProductCard } from '../product-card/product-card';
import type { Product } from '../../models/product';
import type { ProductViewMode } from '../product-view-toggle/product-view-toggle';

/**
 * Displays the catalogue results and their loading, error and empty states.
 * The parent page remains responsible for fetching and filtering products.
 */
@Component({
  selector: 'app-product-catalog-results',
  imports: [Loader, ProductCard],
  templateUrl: './product-catalog-results.html',
  styleUrl: './product-catalog-results.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCatalogResults {
  readonly products = input<Product[]>([]);
  readonly loading = input(false);
  readonly error = input<string | null>(null);
  readonly searchTerm = input('');
  readonly viewMode = input<ProductViewMode>('list');
}
