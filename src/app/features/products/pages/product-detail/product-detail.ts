import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';

import { Loader } from '../../../../shared/components/loader/loader';
import { CartService } from '../../../cart/services/cart.service';
import { ProductComparison } from '../../components/product-comparison/product-comparison';
import { ProductGallery } from '../../components/product-gallery/product-gallery';
import { ProductInformation } from '../../components/product-information/product-information';
import type { ProductDetail as ProductDetailModel } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Displays the information of a product selected from the catalogue.
 * Coordinates product data, image gallery, shopping cart and comparison.
 */
@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, Loader, ProductGallery, ProductInformation, ProductComparison],
  templateUrl: './product-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  /** Provides access to the parameters of the current route. */
  private readonly route = inject(ActivatedRoute);

  /** Product API service used to retrieve product details. */
  private readonly productService = inject(ProductService);

  /** Shared cart state used to add the selected product. */
  private readonly cartService = inject(CartService);

  /** Converts the route product ID into a signal. */
  private readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id'))),
    { initialValue: null },
  );

  /** Stores the URL of the image currently selected in the gallery. */
  protected readonly selectedImageUrl = signal<string | null>(null);

  /** Feedback displayed after adding a product to the cart. */
  protected readonly cartFeedback = signal('');

  /** Controls the visibility of the product comparison window. */
  protected readonly comparisonOpen = signal(false);

  /** Loads product details through the centralized product service. */
  protected readonly productResource = this.productService.productResource(this.productId);

  /** Product data exposed to the template, or null when no data is available. */
  protected readonly product = computed(() =>
    this.productResource.hasValue() ? this.productResource.value() : null,
  );

  /** Returns the selected gallery image or the product thumbnail as a fallback. */
  protected readonly selectedImage = computed(() => {
    const product = this.product();
    const selectedUrl = this.selectedImageUrl();

    if (!product) {
      return null;
    }

    return selectedUrl && product.images.includes(selectedUrl) ? selectedUrl : product.thumbnail;
  });

  /** Indicates whether the product request is currently in progress. */
  protected readonly loading = computed(() => this.productResource.isLoading());

  /**
   * Returns a user-friendly error message when the product cannot be displayed.
   * Distinguishes between a missing route ID and an API request failure.
   */
  protected readonly error = computed(() => {
    if (!this.productId()) {
      return 'Producto no encontrado.';
    }

    if (this.productResource.status() === 'error') {
      return 'No se pudo cargar el producto.';
    }

    return null;
  });

  /**
   * Updates the image displayed in the product gallery.
   * @param imageUrl URL of the selected product image.
   */
  protected selectImage(imageUrl: string): void {
    this.selectedImageUrl.set(imageUrl);
  }

  /** Opens the comparison window for the currently displayed product. */
  protected openComparison(): void {
    this.comparisonOpen.set(true);
  }

  /** Closes the comparison window without changing the displayed product. */
  protected closeComparison(): void {
    this.comparisonOpen.set(false);
  }

  /**
   * Adds one unit of the selected product to the shopping cart.
   * @param product Product selected by the customer.
   */
  protected addToCart(product: ProductDetailModel): void {
    if (product.stock <= 0) {
      return;
    }

    this.cartService.addItem(product);
    this.cartFeedback.set(`${product.title} se ha añadido al carrito.`);
  }
}
