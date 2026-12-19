import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';

/** Available product card view modes. */
type ProductViewMode = 'list' | 'grid';

/**
 * Displays an individual product in the product catalogue.
 * Provides navigation to the corresponding product detail page.
 */
@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  // Product displayed by the card.
  product = input.required<Product>();

  // Layout used to display the product card.
  viewMode = input<ProductViewMode>('list');
}
