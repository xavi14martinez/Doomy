import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { ProductDetail } from '../../models/product';

/**
 * Displays the main product image and its selectable thumbnails.
 */
@Component({
  selector: 'app-product-gallery',
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductGallery {
  readonly product = input.required<ProductDetail>();
  readonly selectedImage = input<string | null>(null);
  readonly imageSelected = output<string>();
}
