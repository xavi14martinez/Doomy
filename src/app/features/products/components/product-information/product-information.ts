import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { ProductDetail } from '../../models/product';

/**
 * Displays product information, pricing, availability and purchase actions.
 */
@Component({
  selector: 'app-product-information',
  imports: [CurrencyPipe, DecimalPipe, RouterLink],
  templateUrl: './product-information.html',
  styleUrl: './product-information.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductInformation {
  readonly product = input.required<ProductDetail>();
  readonly cartFeedback = input('');
  readonly addToCart = output<ProductDetail>();

  /** Requests the parent page to open the product comparison. */
  readonly compareProduct = output<void>();
}
