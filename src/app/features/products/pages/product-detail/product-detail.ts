import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';

import { Loader } from '../../../../shared/components/loader/loader';
import { CartService } from '../../../cart/services/cart.service';
import { ProductComparison } from '../../components/product-comparison/product-comparison';
import { ProductGallery } from '../../components/product-gallery/product-gallery';
import { ProductInformation } from '../../components/product-information/product-information';
import { RelatedProducts } from '../../components/related-products/related-products';
import type { ProductDetail as ProductDetailModel } from '../../models/product';
import { ProductService } from '../../services/product.service';

/**
 * Displays the information of a product selected from the catalogue.
 * Coordinates product data, related products, gallery and shopping cart.
 */
@Component({
  selector: 'app-product-detail',
  imports: [
    RouterLink,
    Loader,
    ProductGallery,
    ProductInformation,
    ProductComparison,
    RelatedProducts,
  ],
  templateUrl: './product-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  private readonly productId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id'))),
    { initialValue: null },
  );

  protected readonly selectedImageUrl = signal<string | null>(null);
  protected readonly cartFeedback = signal('');
  protected readonly comparisonOpen = signal(false);

  protected readonly productResource = this.productService.productResource(this.productId);

  protected readonly product = computed(() =>
    this.productResource.hasValue() ? this.productResource.value() : null,
  );

  protected readonly selectedImage = computed(() => {
    const product = this.product();
    const selectedUrl = this.selectedImageUrl();

    if (!product) {
      return null;
    }

    return selectedUrl && product.images.includes(selectedUrl) ? selectedUrl : product.thumbnail;
  });

  protected readonly loading = computed(() => this.productResource.isLoading());

  protected readonly error = computed(() => {
    if (!this.productId()) {
      return 'Producto no encontrado.';
    }

    if (this.productResource.status() === 'error') {
      return 'No se pudo cargar el producto.';
    }

    return null;
  });

  /** Category used to retrieve products related to the current product. */
  private readonly productCategory = computed(() => this.product()?.category ?? '');

  /** Loads products from the current product category. */
  protected readonly relatedProductsResource = this.productService.categoryProductsResource(
    this.productCategory,
  );

  /** Excludes the current product and limits the recommendations to four. */
  protected readonly relatedProducts = computed(() => {
    const currentProduct = this.product();

    if (!currentProduct || !this.relatedProductsResource.hasValue()) {
      return [];
    }

    return this.relatedProductsResource
      .value()
      .products.filter((item) => item.id !== currentProduct.id)
      .slice(0, 4);
  });

  protected selectImage(imageUrl: string): void {
    this.selectedImageUrl.set(imageUrl);
  }

  protected openComparison(): void {
    this.comparisonOpen.set(true);
  }

  protected closeComparison(): void {
    this.comparisonOpen.set(false);
  }

  protected addToCart(product: ProductDetailModel): void {
    if (product.stock <= 0) {
      return;
    }

    this.cartService.addItem(product);
    this.cartFeedback.set(`${product.title} se ha añadido al carrito.`);
  }
}
